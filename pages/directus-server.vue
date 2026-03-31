<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--directus">Страница 3 · Directus · serverMiddleware</div>
      <h1 class="page-header__title">Статьи Directus — через serverMiddleware</h1>
      <p class="page-header__desc">
        <code>asyncData</code> → <code>/api/directus/articles</code> →
        <code>serverMiddleware/directus.js</code> → Directus с Bearer-токеном.
        Токен живёт в <code>privateRuntimeConfig</code> / <code>process.env</code> — клиент его не видит.
      </p>
      <div class="approach">
        <div class="approach__item approach__item--pro">✓ Admin-токен Directus полностью скрыт</div>
        <div class="approach__item approach__item--pro">✓ Можно фильтровать поля на сервере</div>
        <div class="approach__item approach__item--con">✗ Нет useRuntimeConfig в middleware</div>
        <div class="approach__item approach__item--con">✗ process.env вместо типизированного конфига</div>
      </div>
    </div>

    <div v-if="error" class="error">Ошибка: {{ error }}</div>
    <div v-else-if="!articles.length" class="loading">Загрузка статей…</div>
    <div v-else class="articles">
      <article v-for="article in articles" :key="article.id" class="article">
        <div class="article__meta">
          <span class="article__author">{{ article.author || 'Автор неизвестен' }}</span>
          <span class="article__source article__source--directus">Directus via serverMiddleware</span>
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
  name: 'DirectusServerPage',

  async asyncData() {
    try {
      const baseUrl = process.server
        ? `http://127.0.0.1:${process.env.PORT || 3200}`
        : ''

      const res = await fetch(`${baseUrl}/api/directus/articles`, {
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
