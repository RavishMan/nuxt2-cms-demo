<template>
  <div>
    <nuxt-link to="/news" class="back">← Все новости</nuxt-link>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-else-if="!item" class="loading">Загрузка…</div>
    <article v-else class="article-page">
      <div class="article-page__meta">
        <span class="type-badge" :class="`type-badge--${item.type}`">{{ typeLabel(item.type) }}</span>
        <span class="article-page__date">{{ formatDate(item.publishedOn) }}</span>
      </div>
      <h1 class="article-page__title">{{ item.title }}</h1>
      <p v-if="item.excerpt" class="article-page__excerpt">{{ item.excerpt }}</p>
      <div class="article-page__body">
        <pre class="article-page__pre">{{ item.body }}</pre>
      </div>
    </article>
  </div>
</template>

<script>
export default {
  name: 'NewsDetailPage',
  async asyncData({ params }) {
    const baseUrl = process.server ? `http://127.0.0.1:${process.env.PORT || 3200}` : ''
    try {
      const res = await fetch(`${baseUrl}/api/uzum/news/${params.slug}`)
      if (res.status === 404) return { item: null, error: 'Новость не найдена' }
      const item = await res.json()
      return { item, error: null }
    } catch (e) {
      return { item: null, error: e.message }
    }
  },
  data() { return { item: null, error: null } },
  methods: {
    typeLabel(t) { return { news: 'Новость', event: 'Событие', press_release: 'Пресс-релиз' }[t] || t },
    formatDate(d) { return d ? new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '' },
  },
}
</script>

<style scoped>
.back { display: inline-block; margin-bottom: 28px; font-size: 0.85rem; color: #64748b; text-decoration: none; }
.back:hover { color: #a78bfa; }
.article-page__meta { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
.type-badge { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; padding: 3px 10px; border-radius: 20px; }
.type-badge--news { background: rgba(124,58,237,0.15); color: #a78bfa; }
.type-badge--event { background: rgba(59,130,246,0.15); color: #60a5fa; }
.type-badge--press_release { background: rgba(16,185,129,0.15); color: #34d399; }
.article-page__date { font-size: 0.82rem; color: #4a5568; }
.article-page__title { font-size: 2rem; font-weight: 800; color: #e2e8f0; margin-bottom: 14px; line-height: 1.3; }
.article-page__excerpt { font-size: 1rem; color: #94a3b8; margin-bottom: 28px; padding: 16px 20px; background: #1a1d2e; border-left: 3px solid #7c3aed; border-radius: 0 8px 8px 0; line-height: 1.7; }
.article-page__pre { font-family: inherit; font-size: 0.95rem; color: #94a3b8; white-space: pre-wrap; line-height: 1.8; }
</style>
