<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Тендеры · serverMiddleware</div>
      <h1 class="page-header__title">Тендеры</h1>
      <p class="page-header__desc"><code>asyncData</code> → <code>/api/uzum/tenders</code> → serverMiddleware → Strapi</p>
    </div>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-else-if="!tenders.length" class="loading">Тендеров нет</div>
    <div v-else class="tenders">
      <div v-for="t in tenders" :key="t.id" class="tender">
        <div class="tender__header">
          <div class="tender__status" :class="`tender__status--${t.status}`">{{ statusLabel(t.status) }}</div>
          <span v-if="t.deadline" class="tender__deadline">Дедлайн: {{ formatDate(t.deadline) }}</span>
        </div>
        <h2 class="tender__title">{{ t.title }}</h2>
        <pre v-if="t.description" class="tender__pre">{{ t.description }}</pre>
        <div class="tender__footer">
          <a href="mailto:tender@uzumbank.uz" class="tender__btn">Подать заявку</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TendersPage',
  async asyncData() {
    const baseUrl = process.server ? `http://127.0.0.1:${process.env.PORT || 3200}` : ''
    try {
      const res = await fetch(`${baseUrl}/api/uzum/tenders`)
      const tenders = await res.json()
      return { tenders: Array.isArray(tenders) ? tenders : [], error: null }
    } catch (e) { return { tenders: [], error: e.message } }
  },
  data() { return { tenders: [], error: null } },
  methods: {
    statusLabel(s) { return { open: 'Открыт', closed: 'Закрыт', cancelled: 'Отменён' }[s] || s },
    formatDate(d) { return d ? new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '' },
  },
}
</script>

<style scoped>
.tenders { display: flex; flex-direction: column; gap: 16px; }
.tender { background: #1a1d2e; border: 1px solid #2d3748; border-radius: 14px; padding: 24px 28px; }
.tender__header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
.tender__status { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; padding: 4px 12px; border-radius: 20px; }
.tender__status--open { background: rgba(16,185,129,0.15); color: #34d399; }
.tender__status--closed { background: rgba(100,116,139,0.15); color: #64748b; }
.tender__status--cancelled { background: rgba(239,68,68,0.1); color: #f87171; }
.tender__deadline { font-size: 0.8rem; color: #f59e0b; }
.tender__title { font-size: 1.1rem; font-weight: 700; color: #e2e8f0; margin-bottom: 14px; }
.tender__pre { font-family: inherit; font-size: 0.88rem; color: #94a3b8; white-space: pre-wrap; line-height: 1.7; margin-bottom: 16px; }
.tender__footer { border-top: 1px solid #2d3748; padding-top: 16px; }
.tender__btn { display: inline-block; padding: 8px 20px; border-radius: 8px; background: rgba(59,130,246,0.15); color: #60a5fa; border: 1px solid rgba(59,130,246,0.3); font-size: 0.85rem; font-weight: 600; text-decoration: none; }
</style>
