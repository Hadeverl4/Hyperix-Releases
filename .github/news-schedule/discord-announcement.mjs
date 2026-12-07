import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const webhookPattern = /^https:\/\/discord\.com\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+$/

export async function sendDiscordAnnouncement(embed, { webhook, fetchImpl = fetch }) {
  if (!webhook) return false
  if (!webhookPattern.test(webhook)) throw new Error('Invalid Discord webhook configuration')

  let response
  try {
    response = await fetchImpl(`${webhook}?wait=true`, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed], allowed_mentions: { parse: [] } })
    })
  } catch {
    throw new Error('Discord did not confirm delivery')
  }
  await response.body?.cancel().catch(() => {})
  if (!response.ok) throw new Error(`Discord returned HTTP ${response.status}`)
  return true
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const tag = process.argv[2]
  if (!/^v\d+\.\d+\.\d+$/.test(tag)) {
    console.error('Expected a stable Hyperix release tag')
    process.exitCode = 1
  } else {
    // No top-level await: vite.news-editor.config.ts loads this module (through news-publish.mjs) as CommonJS.
    void (async () => { try {
      const manifest = JSON.parse(readFileSync(process.argv[3], 'utf8'))
      const notes = Array.from(manifest.notes.trim())
      const excerpt = notes.length > 600 ? `${notes.slice(0, 600).join('')}…` : notes.join('')
      const sent = await sendDiscordAnnouncement({
        title: `Hyperix Launcher ${tag} đã phát hành`,
        description: [excerpt, 'Xem ghi chú đầy đủ và tải bộ cài trên GitHub.'].filter(Boolean).join('\n\n'),
        url: `https://github.com/Hadeverl4/Hyperix-Releases/releases/tag/${tag}`
      }, { webhook: process.env.HYPERIX_DISCORD_RELEASE_WEBHOOK_URL })
      if (sent) console.log('Posted the release announcement to Discord.')
    } catch {
      console.error('Discord announcement failed. Check the webhook configuration and release manifest.')
      process.exitCode = 1
    } })()
  }
}
