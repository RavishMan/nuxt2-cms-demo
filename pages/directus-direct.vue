<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--directus">Страница 4 · Directus · Direct</div>
      <h1 class="page-header__title">Статьи Directus — прямой запрос</h1>
      <p class="page-header__desc">
        <code>asyncData</code> запрашивает Directus напрямую на
        <code>{{ $config.directusPublicUrl }}/items/articles</code>.
        Viewer-токен берётся из <code>publicRuntimeConfig</code> — он виден клиенту.
      </p>
      <div class="approach">
        <div class="approach__item approach__item--pro">✓ Просто, без серверного слоя</div>
        <div class="approach__item approach__item--con">✗ Токен viewer виден в браузере</div>
        <div class="approach__item approach__item--con">✗ URL Directus виден клиенту</div>
      </div>
    </div>

    <div v-if="error" class="error">Ошибка: {{ error }}</div>
    <div v-else-if="!articles.length" class="loading">Загрузка статей…</div>
    <div v-else class="articles">
      <article v-for="article in articles" :key="article.id" class="article">
        <div class="article__meta">
          <span class="article__author">{{ article.author || 'Автор неизвестен' }}</span>
          <span class="article__source article__source--directus">Directus Direct</span>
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
  name: 'DirectusDirectPage',

  async asyncData({ $config }) {
    try {
      const res = await fetch(
        `${$config.directusPublicUrl}/items/articles?filter[status][_eq]=published`,
        {
          headers: {
            // publicRuntimeConfig — токен виден клиенту, только read-only viewer
            Authorization: `Bearer ${$config.directusViewerToken}`,
            Accept: 'application/json',
          },
        }
      )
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
