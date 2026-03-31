<template>
  <div>
    <div class="page-header">
      <div class="page-header__badge page-header__badge--strapi">Вакансии · serverMiddleware</div>
      <h1 class="page-header__title">Вакансии банка</h1>
      <p class="page-header__desc"><code>asyncData</code> → <code>/api/uzum/vacancies</code> → serverMiddleware → Strapi</p>
    </div>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-else-if="!vacancies.length" class="loading">Вакансий пока нет</div>
    <div v-else class="vacancies">
      <div v-for="v in vacancies" :key="v.id" class="vacancy">
        <div class="vacancy__header">
          <div>
            <h2 class="vacancy__title">{{ v.title }}</h2>
            <div class="vacancy__meta">
              <span v-if="v.department" class="vacancy__dept">{{ v.department }}</span>
              <span class="vacancy__loc">📍 {{ v.location || 'Ташкент' }}</span>
            </div>
          </div>
          <a href="mailto:hr@uzumbank.uz" class="vacancy__apply">Откликнуться</a>
        </div>
        <div v-if="v.description" class="vacancy__section">
          <h3 class="vacancy__section-title">Обязанности</h3>
          <pre class="vacancy__pre">{{ v.description }}</pre>
        </div>
        <div v-if="v.requirements" class="vacancy__section">
          <h3 class="vacancy__section-title">Требования</h3>
          <pre class="vacancy__pre">{{ v.requirements }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VacanciesPage',
  async asyncData() {
    const baseUrl = process.server ? `http://127.0.0.1:${process.env.PORT || 3200}` : ''
    try {
      const res = await fetch(`${baseUrl}/api/uzum/vacancies`)
      const vacancies = await res.json()
      return { vacancies: Array.isArray(vacancies) ? vacancies : [], error: null }
    } catch (e) { return { vacancies: [], error: e.message } }
  },
  data() { return { vacancies: [], error: null } },
}
</script>

<style scoped>
.vacancies { display: flex; flex-direction: column; gap: 16px; }
.vacancy { background: #1a1d2e; border: 1px solid #2d3748; border-radius: 14px; padding: 24px 28px; }
.vacancy__header { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; margin-bottom: 20px; }
.vacancy__title { font-size: 1.2rem; font-weight: 700; color: #e2e8f0; margin-bottom: 8px; }
.vacancy__meta { display: flex; gap: 10px; flex-wrap: wrap; }
.vacancy__dept { font-size: 0.78rem; padding: 3px 10px; border-radius: 20px; background: rgba(124,58,237,0.1); color: #a78bfa; }
.vacancy__loc { font-size: 0.8rem; color: #64748b; }
.vacancy__apply { flex-shrink: 0; padding: 10px 20px; border-radius: 10px; background: #7c3aed; color: white; font-size: 0.85rem; font-weight: 600; text-decoration: none; }
.vacancy__section { margin-top: 16px; }
.vacancy__section-title { font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: #4a5568; margin-bottom: 8px; }
.vacancy__pre { font-family: inherit; font-size: 0.88rem; color: #94a3b8; white-space: pre-wrap; line-height: 1.7; }
</style>
