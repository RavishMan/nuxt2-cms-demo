<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Страница 1 · Strapi · Direct</div>
      <h1 class="page-header__title">Статьи Strapi — прямой запрос</h1>
      <p class="page-header__desc">
        <code>asyncData</code> делает fetch напрямую на
        <code>{{ $config.strapiPublicUrl }}/api/articles</code>.
        В Nuxt 2 нет встроенного <code>useFetch</code> — используем нативный <code>fetch</code>.
      </p>
      <div class="approach">
        <div class="approach__item approach__item--pro">✓ Просто и прозрачно</div>
        <div class="approach__item approach__item--pro">✓ Данные готовы до рендера (SSR)</div>
        <div class="approach__item approach__item--con">✗ URL Strapi виден клиенту</div>
        <div class="approach__item approach__item--con">✗ asyncData вместо Composition API</div>
      </div>
    </div>

    <div v-if="error" class="error">Ошибка: {{ error }}</div>
    <div v-else-if="!articles.length" class="loading">Загрузка статей…</div>
    <div v-else class="articles">
      <article v-for="article in articles" :key="article.id" class="article">
        <div class="article__meta">
          <span class="article__author">{{ article.author || 'Автор неизвестен' }}</span>
          <span class="article__source article__source--strapi">Strapi Direct</span>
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
  name: 'StrapiDirectPage',

  // asyncData — Nuxt 2 способ получить данные до рендера (SSR)
  // Выполняется на сервере при первом запросе и на клиенте при навигации
  async asyncData({ $config, error: nuxtError }) {
    try {
      const res = await fetch(`${$config.strapiPublicUrl}/api/articles`, {
        headers: { Accept: 'application/json' },
      })
      const json = await res.json()
      return { articles: json.data || [], error: null }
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
