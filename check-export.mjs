import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = name => readFile('out/' + name, 'utf8')
const home = 'https://li-mingxiang.github.io/'
const verification = 'google5b06b58558b13688.html'
assert.equal((await read(verification)).trim(), 'google-site-verification: ' + verification)
const html = (await read('index.html')).split('<script>self.__next_f.push')[0]
assert.equal(html.match(/rel="canonical"/g)?.length, 1)
assert.match(html, /<meta name="description" content="[^"]*Mingxiang Li[^"]*USTC[^"]*"/)
assert.match(html, /<meta name="robots" content="index, follow"/)
assert(html.includes('rel="canonical" href="' + home + '"'))
assert(html.includes('property="og:url" content="' + home + '"'))
assert(!/noindex|jialeliu|University of Example/i.test(html))
const person = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)</)[1])
assert.equal(person['@type'], 'Person')
assert.equal(person.url, home)
assert.equal(person.name, 'Mingxiang Li')
const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)[1]
for (const word of ['Mingxiang Li', 'ShapeNav', 'USTC', 'CUHK', 'HDU', 'National Scholarship', 'dQujukOWGC', '3767308.3835502']) {
  assert(main.includes(word), word)
}
for (const [variable, key] of [['GOOGLE_SITE_VERIFICATION','google-site-verification'], ['BING_SITE_VERIFICATION','msvalidate.01']]) {
  const token = process.env[variable]
  if (token) assert(html.includes('name="' + key + '" content="' + token + '"'), key)
}
assert((await read('robots.txt')).includes('Sitemap: ' + home + 'sitemap.xml'))
assert((await read('sitemap.xml')).includes('<loc>' + home + '</loc>'))
console.log('Static homepage and SEO checks passed.')
