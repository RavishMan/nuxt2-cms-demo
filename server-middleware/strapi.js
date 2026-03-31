/**
 * serverMiddleware: Strapi proxy
 *
 * Обрабатывает GET /api/strapi/articles
 * Проксирует запрос к Strapi на сервере — клиент не видит реальный URL Strapi.
 *
 * В Nuxt 2 serverMiddleware — это Express/Connect-совместимый обработчик.
 * Аналог Nitro server route из Nuxt 4, но без TypeScript и автоимпортов.
 */

const fetch = require('node-fetch')

// Читаем приватный конфиг из env напрямую (privateRuntimeConfig недоступен здесь)
const STRAPI_URL = process.env.NUXT_STRAPI_URL || 'http://127.0.0.1:1337'

module.exports = async function strapiMiddleware(req, res, next) {
  // Обрабатываем только /articles
  if (req.url !== '/articles' && req.url !== '/articles/') {
    return next()
  }

  if (req.method !== 'GET') {
    res.statusCode = 405
    return res.end('Method Not Allowed')
  }

  try {
    const response = await fetch(`${STRAPI_URL}/api/articles`, {
      headers: { Accept: 'application/json' },
    })

    const json = await response.json()

    // Нормализуем — отдаём только нужные поля, скрываем внутреннюю структуру Strapi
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
