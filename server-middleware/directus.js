/**
 * serverMiddleware: Directus proxy
 *
 * Обрабатывает GET /api/directus/articles
 * Проксирует запрос к Directus с admin-токеном на сервере.
 * Клиент видит только /api/directus/articles — токен Directus скрыт.
 *
 * Ключевое отличие от Nuxt 4 Nitro:
 * - Здесь обычный Node.js/Express обработчик без TypeScript
 * - Нет useRuntimeConfig() — читаем прямо из process.env
 * - Нет $fetch — используем node-fetch
 */

const fetch = require('node-fetch')

const DIRECTUS_URL = process.env.NUXT_DIRECTUS_URL || 'http://127.0.0.1:8055'
const DIRECTUS_TOKEN = process.env.NUXT_DIRECTUS_TOKEN || 'nuxt-demo-static-token-2026'

module.exports = async function directusMiddleware(req, res, next) {
  if (req.url !== '/articles' && req.url !== '/articles/') {
    return next()
  }

  if (req.method !== 'GET') {
    res.statusCode = 405
    return res.end('Method Not Allowed')
  }

  try {
    const response = await fetch(
      `${DIRECTUS_URL}/items/articles?filter[status][_eq]=published&fields=id,title,slug,summary,body,author,status`,
      {
        headers: {
          Authorization: `Bearer ${DIRECTUS_TOKEN}`,
          Accept: 'application/json',
        },
      }
    )

    const json = await response.json()

    // Нормализуем — отдаём только нужные поля
    const articles = (json.data || []).map((a) => ({
      id: a.id,
      title: a.title,
      slug: a.slug,
      summary: a.summary,
      body: a.body,
      author: a.author,
    }))

    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(articles))
  } catch (err) {
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: true, message: err.message }))
  }
}
