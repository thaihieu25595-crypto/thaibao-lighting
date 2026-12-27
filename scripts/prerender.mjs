// Sau khi build: dựng sẵn HTML, tiêu đề, mô tả cho từng trang, rồi tạo sitemap.xml và robots.txt
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)
const { ALL_PATHS, SITE_URL, SITE_NAME, HOTLINE, ZALO_URL, FACEBOOK_URL, resolveRoute, getMeta, render } = ssr

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--head-start-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html thiếu chỗ đánh dấu <!--head-start--> hoặc <div id="root"></div>')
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const jsonLd = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`
const abs = u => (u && u.startsWith('/') ? SITE_URL + u : u)
const DEFAULT_IMAGE = SITE_URL + '/og-cover.jpg'

function headFor(route) {
  const meta = getMeta(route)
  const url = SITE_URL + route.path
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.desc)}" />`,
    meta.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="${route.page === 'product' ? 'product' : route.page === 'post' ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:locale" content="vi_VN" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.desc)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(abs(meta.image) || DEFAULT_IMAGE)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  if (route.page === 'home') {
    tags.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': SITE_URL + '/#website',
      name: SITE_NAME,
      alternateName: ['Thai Bao Lighting', 'Thái Bảo - Lighting', 'ThaiBaoLighting', 'thaibaolighting.com'],
      url: SITE_URL + '/',
      inLanguage: 'vi',
      publisher: { '@id': SITE_URL + '/#store' },
    }))
    tags.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'Store',
      '@id': SITE_URL + '/#store',
      name: SITE_NAME,
      alternateName: ['Thai Bao Lighting', 'Thái Bảo - Lighting', 'ThaiBaoLighting'],
      slogan: 'Chiếu sáng chuyên nghiệp — Kiến tạo không gian sống',
      url: SITE_URL + '/',
      telephone: '+84' + HOTLINE.slice(1),
      image: DEFAULT_IMAGE,
      logo: SITE_URL + '/logo/logo-thai-bao.png',
      address: { '@type': 'PostalAddress', addressLocality: 'Thành phố Hồ Chí Minh', addressCountry: 'VN' },
      openingHours: 'Mo-Su 08:00-20:00',
      sameAs: [ZALO_URL, FACEBOOK_URL].filter(Boolean),
    }))
  }
  if (route.page === 'post') {
    const a = route.post
    tags.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: a.title,
      description: a.short,
      image: abs(a.cover),
      datePublished: a.date,
      dateModified: a.date,
      inLanguage: 'vi',
      mainEntityOfPage: url,
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL + '/' },
      publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: SITE_URL + '/logo/logo-thai-bao.png' } },
    }))
  }
  if (route.page === 'product') {
    const p = route.product
    tags.push(jsonLd({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.name,
      description: p.desc,
      image: abs(p.img),
      ...(p.code ? { sku: p.code, mpn: p.code } : {}),
      brand: { '@type': 'Brand', name: SITE_NAME },
      offers: {
        '@type': 'Offer',
        url,
        priceCurrency: 'VND',
        price: p.price,
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@type': 'Organization', name: SITE_NAME },
      },
    }))
  }
  return tags.join('\n    ')
}

function page(routePath) {
  const route = resolveRoute(routePath)
  return template
    .replace(/<!--head-start-->[\s\S]*?<!--head-end-->/, headFor(route))
    .replace('<div id="root"></div>', `<div id="root">${render(routePath)}</div>`)
}

// "/" -> dist/index.html, "/den-tha" -> dist/den-tha.html (Vercel phục vụ ở /den-tha)
for (const p of ALL_PATHS) {
  const file = p === '/' ? 'index.html' : p.slice(1) + '.html'
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, page(p))
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404'))

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ALL_PATHS.filter(p => !getMeta(resolveRoute(p)).noindex).map(p => `  <url><loc>${SITE_URL}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

console.log(`Đã dựng sẵn ${ALL_PATHS.length} trang + 404, sitemap.xml, robots.txt`)
