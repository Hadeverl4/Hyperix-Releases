/* Scheduled News posts: signed ahead on the owner's PC, put live by GitHub on the day.
 *
 * Scheduling (scripts/news-publish.mjs, action "schedule") commits the post with its time in
 * website/news/schedule.json, signs the feed as it will look at that time with the news key
 * (and the updater key while LEGACY_V1 is true), encrypts the signed files with
 * NEWS_SCHEDULE_KEY and uploads them to the news-schedule branch of Hyperix-Releases as
 * bundles/<unix time>-<random>.bin. Nothing about the post is public before its time.
 *
 * The "Scheduled news" workflow on Hyperix-Releases runs this file every ten minutes. For each
 * bundle that is due it decrypts, checks both signatures against the committed public keys,
 * checks that the live feed is the one the bundle was signed after, writes the feed files and
 * the post's /news/<id>/ page onto gh-pages and removes the bundle. A live feed that moved on
 * without the bundle being signed again stops the run (GitHub then e-mails a failed run) and
 * the bundle stays. This file uses only Node's built-in modules so it runs on GitHub as is.
 */
import { createCipheriv, createDecipheriv, createHash, createPublicKey, randomBytes, verify as verifySignature } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const ID = /^[a-z0-9][a-z0-9-]{0,63}$/
const BUNDLE_NAME = /^(\d{10})-[a-f0-9]{8}\.bin$/
const MAGIC = Buffer.from('HXS1')
export const SCHEDULE_FILE = 'website/news/schedule.json'
export const MAX_SCHEDULED = 20
/** Earliest and latest time a post can be scheduled for, from now. */
export const SCHEDULE_WINDOW = Object.freeze({ min: 5 * 60, max: 90 * 24 * 60 * 60 })
/** The only gh-pages files a bundle may carry; the post page is built on GitHub from the live news.html. */
const FEED_FILES = ['news/v2/feed.json', 'news/v2/feed.json.sig', 'news/v1/feed.json', 'news/v1/feed.json.sig']
const MAX_BUNDLE_BYTES = 4 * 1024 * 1024

/** website/news/schedule.json: { "<post id>": <Unix seconds> }, at most MAX_SCHEDULED entries. */
export function parseSchedule(text) {
  const value = text === undefined || text === null || text === '' ? {} : JSON.parse(text)
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('schedule.json must be an object')
  const entries = Object.entries(value)
  if (entries.length > MAX_SCHEDULED) throw new Error(`At most ${MAX_SCHEDULED} posts can be scheduled`)
  for (const [id, at] of entries) {
    if (!ID.test(id)) throw new Error(`schedule.json: invalid post id "${id}"`)
    if (!Number.isSafeInteger(at) || at < 1_600_000_000 || at > 9_999_999_999) throw new Error(`schedule.json: invalid time for ${id}`)
  }
  return Object.fromEntries(entries.sort(([a], [b]) => a.localeCompare(b)))
}
export const scheduleText = schedule => JSON.stringify(parseSchedule(JSON.stringify(schedule)), null, 2) + '\n'

/** Posts that are public at `asOf` (Unix seconds): every post without a later scheduled time. */
export const postsAsOf = (posts, schedule, asOf) => posts.filter(post => !(schedule[post.id] > asOf))

const keyBytes = keyText => {
  const key = Buffer.from(String(keyText ?? '').trim(), 'base64')
  if (key.length !== 32) throw new Error('NEWS_SCHEDULE_KEY must be 32 bytes in base64')
  return key
}
/** AES-256-GCM: "HXS1", 12-byte nonce, 16-byte tag, ciphertext of the bundle JSON. */
export function encryptBundle(bundle, keyText) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', keyBytes(keyText), iv)
  cipher.setAAD(MAGIC)
  const body = Buffer.concat([cipher.update(JSON.stringify(bundle), 'utf8'), cipher.final()])
  return Buffer.concat([MAGIC, iv, cipher.getAuthTag(), body])
}
export function decryptBundle(bytes, keyText) {
  if (bytes.length > MAX_BUNDLE_BYTES || bytes.length < 33 || !bytes.subarray(0, 4).equals(MAGIC)) throw new Error('Not a scheduled News bundle')
  const decipher = createDecipheriv('aes-256-gcm', keyBytes(keyText), bytes.subarray(4, 16))
  decipher.setAAD(MAGIC)
  decipher.setAuthTag(bytes.subarray(16, 32))
  return JSON.parse(Buffer.concat([decipher.update(bytes.subarray(32)), decipher.final()]).toString('utf8'))
}
export const bundleName = publishAt => `${publishAt}-${randomBytes(4).toString('hex')}.bin`
export const sha256 = bytes => createHash('sha256').update(bytes).digest('hex')

/** Tauri signer .sig (minisign, prehashed Ed25519) against a base64 minisign public key file. */
export function verifyFeedSignature(feed, signatureText, publicKeyText) {
  const decode = text => Buffer.from(String(text).trim(), 'base64').toString('utf8').split(/\r?\n/)
  const key = Buffer.from(decode(publicKeyText)[1], 'base64')
  const signatureLines = decode(signatureText)
  const signature = Buffer.from(signatureLines[1], 'base64')
  if (key.subarray(0, 2).toString() !== 'Ed' || signature.subarray(0, 2).toString() !== 'ED' || !key.subarray(2, 10).equals(signature.subarray(2, 10))) return false
  const publicKey = createPublicKey({ key: Buffer.concat([Buffer.from('302a300506032b6570032100', 'hex'), key.subarray(10, 42)]), format: 'der', type: 'spki' })
  const digest = createHash('blake2b512').update(feed).digest()
  if (!verifySignature(null, digest, publicKey, signature.subarray(10, 74))) return false
  const trusted = Buffer.from(signatureLines[2].replace(/^trusted comment: /, ''), 'utf8')
  return verifySignature(null, Buffer.concat([signature.subarray(10, 74), trusted]), publicKey, Buffer.from(signatureLines[3], 'base64'))
}

/** Checks a decrypted bundle completely before anything is written. Returns the feed bytes and item. */
export function checkBundle(bundle, { publishAt, publicKeys }) {
  if (!bundle || bundle.format !== 1 || typeof bundle.id !== 'string' || !ID.test(bundle.id)) throw new Error('Invalid scheduled bundle')
  if (bundle.publishAt !== publishAt) throw new Error(`Bundle time does not match its file name (${bundle.id})`)
  if (typeof bundle.base !== 'string' || !/^[a-f0-9]{64}$/.test(bundle.base)) throw new Error('Invalid bundle base')
  const files = bundle.files
  if (!files || typeof files !== 'object' || Object.keys(files).some(name => !FEED_FILES.includes(name))) throw new Error('A bundle may only carry the News feed files')
  const bytes = Object.fromEntries(Object.entries(files).map(([name, data]) => [name, Buffer.from(String(data), 'base64')]))
  if (!bytes['news/v2/feed.json'] || !bytes['news/v2/feed.json.sig']) throw new Error('A bundle needs the v2 feed and its signature')
  let feed
  for (const dir of ['v2', 'v1']) {
    const body = bytes[`news/${dir}/feed.json`], sig = bytes[`news/${dir}/feed.json.sig`]
    if (!body && !sig) continue
    if (!body || !sig || !publicKeys[dir]) throw new Error(`The ${dir} feed is incomplete or has no public key`)
    if (!verifyFeedSignature(body, sig.toString('utf8'), publicKeys[dir])) throw new Error(`The ${dir} signature does not verify`)
    if (feed && !feed.equals(body)) throw new Error('The v1 and v2 feeds differ')
    feed = body
  }
  const parsed = JSON.parse(feed.toString('utf8'))
  if (parsed.schema !== 1 || parsed.generatedAt !== publishAt || !Array.isArray(parsed.items)) throw new Error('The signed feed is not the one for this time')
  const item = parsed.items.find(entry => entry && entry.id === bundle.id)
  if (!item) throw new Error(`The signed feed does not contain ${bundle.id}`)
  return { bytes, item }
}

/**
 * Puts every due bundle live, oldest first. `pagesDir` is a gh-pages checkout, `scheduleDir` a
 * news-schedule checkout. Stops at the first bundle that cannot go live, leaves it in place and
 * records it as "failed", so the posts before it are still pushed and the run then fails.
 */
export function runDue({ pagesDir, scheduleDir, publicKeys, key, now = Math.floor(Date.now() / 1000), log = () => {} }) {
  const folder = join(scheduleDir, 'bundles')
  const names = existsSync(folder) ? readdirSync(folder).filter(name => BUNDLE_NAME.test(name)).sort() : []
  const done = []
  const postPages = createRequire(join(here, 'x.cjs'))('./news-post-pages.cjs')
  for (const name of names) {
    const publishAt = Number(BUNDLE_NAME.exec(name)[1])
    if (publishAt > now) break
    const path = join(folder, name)
    try {
      publishBundle(path, publishAt)
    } catch (error) {
      done.push({ id: name, state: 'failed', error: error.message })
      log(`${name}: ${error.message}`)
      break
    }
  }
  return done

  function publishBundle(path, publishAt) {
    const bundle = decryptBundle(readFileSync(path), key)
    const { bytes, item } = checkBundle(bundle, { publishAt, publicKeys })
    const liveBytes = readFileSync(join(pagesDir, 'news', 'v2', 'feed.json'))
    const live = JSON.parse(liveBytes.toString('utf8'))
    if (Array.isArray(live.items) && live.items.some(entry => entry && entry.id === bundle.id) && live.generatedAt >= publishAt) {
      // Already published (a later normal publish included it): nothing to write.
      rmSync(path)
      done.push({ id: bundle.id, state: 'already live' })
      log(`${bundle.id}: already live`)
      return
    }
    if (sha256(liveBytes) !== bundle.base) {
      throw new Error(`${bundle.id}: the live feed changed after this post was scheduled. Open the News editor and publish or schedule anything to sign the scheduled posts again.`)
    }
    for (const [file, content] of Object.entries(bytes)) writeFileSync(join(pagesDir, file), content)
    const pageDir = join(pagesDir, 'news', bundle.id)
    mkdirSync(pageDir, { recursive: true })
    writeFileSync(join(pageDir, 'index.html'), postPages.postPage(readFileSync(join(pagesDir, 'news.html'), 'utf8'), item))
    // The website publisher tracks the files it owns; the page joins that list.
    const manifest = join(pagesDir, '.hyperix-website-files')
    if (existsSync(manifest)) {
      const listed = readFileSync(manifest, 'utf8').split('\n').map(line => line.trim()).filter(Boolean)
      const page = `news/${bundle.id}/index.html`
      if (!listed.includes(page)) writeFileSync(manifest, [...listed, page].sort().join('\n') + '\n')
    }
    rmSync(path)
    done.push({ id: bundle.id, state: 'published', discord: bundle.discord ?? null })
    log(`${bundle.id}: published (scheduled for ${new Date(publishAt * 1000).toISOString()})`)
  }
}

const argument = name => { const at = process.argv.indexOf(name); return at > 0 ? process.argv[at + 1] : undefined }

/*
 * On GitHub, in two steps so Discord only hears about a post once gh-pages is pushed:
 *   node news-schedule-runner.mjs --pages <gh-pages dir> --schedule <news-schedule dir> --keys <dir with the .pub files> --report <file>
 *   node news-schedule-runner.mjs --announce <file>     (HYPERIX_DISCORD_WEBHOOK_URL, optional)
 * No top-level await: vite.news-editor.config.ts loads this module (through news-publish.mjs) as CommonJS.
 */
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  void (async () => {
    try {
      const announce = argument('--announce')
      if (announce) {
        const webhook = process.env.HYPERIX_DISCORD_WEBHOOK_URL
        const report = existsSync(announce) ? JSON.parse(readFileSync(announce, 'utf8')) : []
        if (webhook) {
          const { sendDiscordAnnouncement } = await import('./discord-announcement.mjs')
          for (const entry of report) {
            if (entry.state !== 'published' || !entry.discord) continue
            try { await sendDiscordAnnouncement(entry.discord, { webhook }) } catch (error) { console.log(`${entry.id}: Discord announcement failed (${error.message})`) }
          }
        }
        // A bundle that could not go live fails the run here, after the others were pushed.
        for (const entry of report.filter(item => item.state === 'failed')) { console.error(`${entry.id}: ${entry.error}`); process.exitCode = 1 }
        return
      }
      const keys = resolve(argument('--keys') ?? here)
      const publicKeys = { v2: readFileSync(join(keys, 'hyperix-news.pub'), 'utf8') }
      if (existsSync(join(keys, 'hyperkraft-updater.pub'))) publicKeys.v1 = readFileSync(join(keys, 'hyperkraft-updater.pub'), 'utf8')
      const done = runDue({ pagesDir: resolve(argument('--pages')), scheduleDir: resolve(argument('--schedule')), publicKeys, key: process.env.NEWS_SCHEDULE_KEY, log: console.log })
      if (argument('--report')) writeFileSync(resolve(argument('--report')), JSON.stringify(done))
      if (!done.length) console.log('Nothing was due.')
      // The posts before a failed bundle are pushed; the run fails afterwards (--report given) or now.
      if (done.some(entry => entry.state === 'failed') && !argument('--report')) process.exitCode = 1
    } catch (error) {
      console.error(error.message)
      process.exitCode = 1
    }
  })()
}
