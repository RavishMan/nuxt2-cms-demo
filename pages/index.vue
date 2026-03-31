<template>
  <div class="home">
    <div class="hero">
      <h1 class="hero__title">Nuxt 2 × CMS Demo</h1>
      <p class="hero__subtitle">
        Те же 4 подхода — но на Nuxt 2.17 с <code>serverMiddleware</code> вместо Nitro
      </p>
    </div>

    <div class="diff">
      <div class="diff__title">⚡ Nuxt 2 vs Nuxt 4 — ключевые отличия</div>
      <div class="diff__row">
        <span class="diff__label">Серверный слой</span>
        <span class="diff__v2">serverMiddleware (Connect/Express)</span>
        <span class="diff__v4">Nitro (встроен, TypeScript)</span>
      </div>
      <div class="diff__row">
        <span class="diff__label">Конфиг</span>
        <span class="diff__v2">privateRuntimeConfig</span>
        <span class="diff__v4">runtimeConfig (server-only)</span>
      </div>
      <div class="diff__row">
        <span class="diff__label">Fetch</span>
        <span class="diff__v2">axios / node-fetch (вручную)</span>
        <span class="diff__v4">встроенный useFetch / $fetch</span>
      </div>
      <div class="diff__row">
        <span class="diff__label">Роутинг API</span>
        <span class="diff__v2">server-middleware/*.js (ручной req/res)</span>
        <span class="diff__v4">server/api/*.ts (автоимпорт)</span>
      </div>
      <div class="diff__row">
        <span class="diff__label">Данные на странице</span>
        <span class="diff__v2">asyncData() { return fetch(...) }</span>
        <span class="diff__v4">await useFetch(...)</span>
      </div>
    </div>

    <div class="cards">
      <nuxt-link to="/strapi-direct" class="card card--strapi">
        <div class="card__badge">Страница 1</div>
        <h2 class="card__title">Strapi → Direct</h2>
        <p class="card__desc">
          <code>asyncData</code> запрашивает Strapi напрямую.
          URL виден в клиенте, токен не нужен (публичный API).
        </p>
        <div class="card__stack">
          <span class="tag">asyncData</span>
          <span class="tag">Client fetch</span>
          <span class="tag">Strapi REST</span>
        </div>
      </nuxt-link>

      <nuxt-link to="/strapi-server" class="card card--strapi">
        <div class="card__badge">Страница 2</div>
        <h2 class="card__title">Strapi → Middleware</h2>
        <p class="card__desc">
          <code>asyncData</code> → <code>/api/strapi/articles</code> →
          <code>serverMiddleware</code> → Strapi.
          URL Strapi скрыт на сервере.
        </p>
        <div class="card__stack">
          <span class="tag">asyncData</span>
          <span class="tag">serverMiddleware</span>
          <span class="tag">node-fetch</span>
        </div>
      </nuxt-link>

      <nuxt-link to="/directus-server" class="card card--directus">
        <div class="card__badge">Страница 3</div>
        <h2 class="card__title">Directus → Middleware</h2>
        <p class="card__desc">
          <code>asyncData</code> → <code>/api/directus/articles</code> →
          <code>serverMiddleware</code> → Directus.
          Admin-токен скрыт на сервере.
        </p>
        <div class="card__stack">
          <span class="tag">asyncData</span>
          <span class="tag">serverMiddleware</span>
          <span class="tag">Bearer token hidden</span>
        </div>
      </nuxt-link>

      <nuxt-link to="/directus-direct" class="card card--directus">
        <div class="card__badge">Страница 4</div>
        <h2 class="card__title">Directus → Direct</h2>
        <p class="card__desc">
          <code>asyncData</code> запрашивает Directus напрямую
          со статическим viewer-токеном из <code>publicRuntimeConfig</code>.
        </p>
        <div class="card__stack">
          <span class="tag">asyncData</span>
          <span class="tag">publicRuntimeConfig</span>
          <span class="tag">Directus REST</span>
        </div>
      </nuxt-link>
    </div>
  </div>
</template>

<style scoped>
.hero { text-align: center; margin-bottom: 36px; }

.hero__title {
  font-size: 2.4rem;
  font-weight: 800;
  background: linear-gradient(135deg, #7c3aed, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 12px;
}

.hero__subtitle { font-size: 1rem; color: #64748b; }
.hero__subtitle code { background: #1a1d2e; padding: 2px 6px; border-radius: 4px; color: #a78bfa; font-size: 0.85rem; }

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.card {
  background: #1a1d2e;
  border: 1px solid #2d3748;
  border-radius: 16px;
  padding: 28px;
  text-decoration: none;
  color: inherit;
  display: block;
  transition: transform 0.15s, border-color 0.15s;
}

.card:hover { transform: translateY(-3px); }
.card--strapi:hover { border-color: #7c3aed; }
.card--directus:hover { border-color: #3b82f6; }

.card__badge { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #4a5568; margin-bottom: 10px; }
.card__title { font-size: 1.3rem; font-weight: 700; margin-bottom: 10px; }
.card--strapi .card__title { color: #a78bfa; }
.card--directus .card__title { color: #60a5fa; }
.card__desc { font-size: 0.9rem; color: #718096; line-height: 1.6; margin-bottom: 16px; }
.card__desc code { background: #0f1117; padding: 2px 6px; border-radius: 4px; font-size: 0.8rem; color: #e2e8f0; }
.card__stack { display: flex; gap: 6px; flex-wrap: wrap; }
.tag { font-size: 0.72rem; padding: 3px 10px; border-radius: 20px; background: #0f1117; color: #64748b; border: 1px solid #2d3748; }
</style>
