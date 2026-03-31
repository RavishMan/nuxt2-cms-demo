/**
 * serverMiddleware: Uzum Bank API proxy
 * Обрабатывает:
 *   GET /api/uzum/news
 *   GET /api/uzum/news/:slug
 *   GET /api/uzum/documents
 *   GET /api/uzum/tariffs
 *   GET /api/uzum/vacancies
 *   GET /api/uzum/tenders
 */

const fetch = require('node-fetch')

const STRAPI_URL = process.env.NUXT_STRAPI_URL || 'http://127.0.0.1:1337'

module.exports = async function uzumMiddleware(req, res, next) {
  const url = req.url.replace(/\/$/, '')

  if (req.method !== 'GET') {
    res.statusCode = 405
    return res.end('Method Not Allowed')
  }

  let strapiUrl = null

  if (url === '/news' || url === '/news/') {
    strapiUrl = `${STRAPI_URL}/api/news-list?sort=published_on:desc&pagination[pageSize]=20`
  } else if (url.startsWith('/news/')) {
    const slug = url.replace('/news/', '')
    strapiUrl = `${STRAPI_URL}/api/news-list?filters[slug][$eq]=${slug}&pagination[pageSize]=1`
  } else if (url === '/documents' || url === '/documents/') {
    const params = new URLSearchParams(req.url.split('?')[1] || '')
    let u = `${STRAPI_URL}/api/documents?sort=doc_date:desc&pagination[pageSize]=50&populate=file`
    if (params.get('category')) u += `&filters[category][$eq]=${params.get('category')}`
    strapiUrl = u
  } else if (url === '/tariffs' || url === '/tariffs/') {
    strapiUrl = `${STRAPI_URL}/api/tariff-archives?sort=effective_date:desc&pagination[pageSize]=20&populate=file`
  } else if (url === '/vacancies' || url === '/vacancies/') {
    strapiUrl = `${STRAPI_URL}/api/vacancies?filters[is_active][$eq]=true&sort=createdAt:desc`
  } else if (url === '/tenders' || url === '/tenders/') {
    strapiUrl = `${STRAPI_URL}/api/tenders?sort=deadline:desc&pagination[pageSize]=20`
  } else {
    return next()
  }

  try {
    const r = await fetch(strapiUrl, { headers: { Accept: 'application/json' } })
    const json = await r.json()

    // Нормализуем ответ
    let result = null

    if (url === '/news' || url === '/news/') {
      result = (json.data || []).map(n => ({
        id: n.id, documentId: n.documentId, title: n.title, slug: n.slug,
        type: n.type, excerpt: n.excerpt, publishedOn: n.published_on, isFeatured: n.is_featured,
      }))
    } else if (url.startsWith('/news/')) {
      const item = json.data?.[0]
      result = item ? { id: item.id, title: item.title, slug: item.slug, type: item.type, excerpt: item.excerpt, body: item.body, publishedOn: item.published_on } : null
      if (!result) { res.statusCode = 404; return res.end(JSON.stringify({ error: 'Not found' })) }
    } else if (url.startsWith('/documents')) {
      result = (json.data || []).map(d => ({
        id: d.id, title: d.title, category: d.category, description: d.description,
        docDate: d.doc_date, isCurrent: d.is_current, fileUrl: d.file?.url ?? null,
      }))
    } else if (url === '/tariffs' || url === '/tariffs/') {
      result = (json.data || []).map(t => ({
        id: t.id, title: t.title, effectiveDate: t.effective_date, localeCode: t.locale_code,
        note: t.note, fileUrl: t.file?.url ?? null,
      }))
    } else if (url === '/vacancies' || url === '/vacancies/') {
      result = (json.data || []).map(v => ({
        id: v.id, title: v.title, slug: v.slug, department: v.department,
        location: v.location, description: v.description, requirements: v.requirements,
      }))
    } else if (url === '/tenders' || url === '/tenders/') {
      result = (json.data || []).map(t => ({
        id: t.id, title: t.title, slug: t.slug, description: t.description,
        deadline: t.deadline, status: t.tender_status,
      }))
    }

    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(result))
  } catch (err) {
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: err.message }))
  }
}
