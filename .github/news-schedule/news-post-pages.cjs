/* One page per News post at /news/<id>/, so every article has its own address (and its own
 * row in the website analytics). Built from news.html and the signed feed when the public
 * website is exported; a removed post loses its page on the next publish. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const SITE = 'https://hyperixl.id.vn';
const ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const IMAGE = /^\/news\/images\/[a-z0-9][a-z0-9._-]{0,80}\.(?:png|jpg|jpeg|webp)$/;
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pick = (localized, lang) => (localized && (localized[lang] || localized.en)) || '';

/** news.html turned into the page of one post (English head; the page script follows the reader's language). */
function postPage(template, item) {
  if (!item || !ID.test(item.id)) throw Error('Invalid News post id');
  const title = pick(item.title, 'en');
  const summary = pick(item.summary, 'en');
  const url = `${SITE}/news/${item.id}/`;
  const head = [
    '<base href="../../">',
    `<meta name="hyperix-post" content="${item.id}">`,
    `<link rel="canonical" href="${url}">`,
    '<meta property="og:type" content="article">',
    '<meta property="og:site_name" content="Hyperix Launcher">',
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(summary)}">`,
    ...(typeof item.image === 'string' && IMAGE.test(item.image) ? [`<meta property="og:image" content="${SITE}${item.image}">`] : [])
  ].join('\n');
  const swap = (text, pattern, value) => {
    if (!pattern.test(text)) throw Error('news.html is missing ' + pattern);
    return text.replace(pattern, () => value);
  };
  let page = swap(template, /<meta charset="utf-8">/i, '<meta charset="utf-8">\n' + head);
  page = swap(page, /<title>[^<]*<\/title>/, `<title>${escape(title)} — Hyperix</title>`);
  page = swap(page, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${escape(summary)}">`);
  return page;
}

/** Writes news/<id>/index.html in an exported site for every post in its signed v2 feed. */
function writePostPages(destination) {
  const template = fs.readFileSync(path.join(destination, 'news.html'), 'utf8');
  const feed = JSON.parse(fs.readFileSync(path.join(destination, 'news', 'v2', 'feed.json'), 'utf8'));
  if (!feed || feed.schema !== 1 || !Array.isArray(feed.items)) throw Error('Invalid News feed');
  const written = [];
  for (const item of feed.items) {
    const dir = path.join(destination, 'news', item && item.id);
    // Never write over the feed, the images or another post (news-rules also reserves these ids).
    if (!item || !ID.test(item.id) || fs.existsSync(dir)) throw Error('News post id cannot have a page: ' + (item && item.id));
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'index.html'), postPage(template, item));
    written.push(`news/${item.id}/index.html`);
  }
  return written;
}

module.exports = { postPage, writePostPages };
