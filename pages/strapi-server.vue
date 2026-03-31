<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Страница 2 · Strapi · serverMiddleware</div>
      <h1 class="page-header__title">Статьи Strapi — через serverMiddleware</h1>
      <p class="page-header__desc">
        <code>asyncData</code> запрашивает <code>/api/strapi/articles</code> —
        наш <code>serverMiddleware/strapi.js</code> проксирует к Strapi.
        Реальный URL Strapi скрыт в <code>privateRuntimeConfig</code>.
      </p>
      <div class="approach">
        <div class="approach__item approach__item--pro">✓ URL и токен Strapi скрыты</div>
        <div class="approach__item approach__item--pro">✓ Можно добавить трансформацию данных</div>
        <div class="approach__item approach__item--pro">✓ Аналог Nitro server route в Nuxt 2</div>
        <div class="approach__item approach__item--con">✗ Нет TypeScript, нет автоимпортов</div>
        <div class="approach__item approach__item--con">✗ Ручной req/res вместо defineEventHandler</div>
      </div>
    </div>

    <div v-if="error" class="error">Ошибка: {{ error }}</div>
    <div v-else-if="!articles.length" class="loading">Загрузка статей…</div>
    <div v-else class="articles">
      <article v-for="article in articles" :key="article.id" class="article">
        <div class="article__meta">
          <span class="article__author">{{ article.author || 'Автор неизвестен' }}</span>
          <span class="article__source article__source--strapi">Strapi via serverMiddleware</span>
        </div>
        <h2 class="article__title">{{ article.title }}</h2>
        <p v-if="article.summary" class="article__summary">{{ article.summary }}</p>
        <div v-if="article.body" class="article__body">
          <pre class="article__pre">{{ article.body }}</pre>
        </div>
      </article>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StrapiServerPage',

  async asyncData({ req }) {
    try {
      // На сервере (SSR) нужен абсолютный URL — браузер не знает базу
      // На клиенте (SPA-навигация) можно относительный
      const baseUrl = process.server
        ? `http://127.0.0.1:${process.env.PORT || 3200}`
        : ''

      const res = await fetch(`${baseUrl}/api/strapi/articles`, {
        headers: { Accept: 'application/json' },
      })
      const articles = await res.json()
      return { articles: Array.isArray(articles) ? articles : [], error: null }
    } catch (err) {
      return { articles: [], error: err.message }
    }
  },

  data() {
    return {
      articles: [],
      error: null,
    }
  },
}
</script>
