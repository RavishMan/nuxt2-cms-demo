<template>
  <div class="app">
    <header class="header">
      <div class="header__inner">
        <nuxt-link to="/" class="header__logo">🧩 CMS Demo <span class="header__v">Nuxt 2</span></nuxt-link>
        <nav class="header__nav">
          <nuxt-link to="/strapi-direct" class="header__link">Strapi Direct</nuxt-link>
          <nuxt-link to="/strapi-server" class="header__link">Strapi + MW</nuxt-link>
          <nuxt-link to="/directus-server" class="header__link">Directus + MW</nuxt-link>
          <nuxt-link to="/directus-direct" class="header__link">Directus Direct</nuxt-link>
          <span class="header__sep">|</span>
          <nuxt-link to="/news" class="header__link header__link--bank">Новости</nuxt-link>
          <nuxt-link to="/documents" class="header__link header__link--bank">Документы</nuxt-link>
          <nuxt-link to="/vacancies" class="header__link header__link--bank">Вакансии</nuxt-link>
          <nuxt-link to="/tenders" class="header__link header__link--bank">Тендеры</nuxt-link>
        </nav>
      </div>
    </header>

    <main class="main">
      <nuxt />
    </main>

    <footer class="footer">
      <p>Nuxt 2.17 × Strapi × Directus — Demo on <code>thankful-throne</code></p>
    </footer>
  </div>
</template>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #0f1117;
  color: #e2e8f0;
  line-height: 1.6;
}

.app { min-height: 100vh; display: flex; flex-direction: column; }

.header {
  background: #1a1d2e;
  border-bottom: 1px solid #2d3748;
  padding: 0 24px;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.header__logo {
  font-size: 1.1rem;
  font-weight: 700;
  color: #7c3aed;
  text-decoration: none;
}

.header__v {
  font-size: 0.7rem;
  background: rgba(124,58,237,0.2);
  padding: 2px 7px;
  border-radius: 10px;
  vertical-align: middle;
  margin-left: 4px;
}

.header__nav { display: flex; gap: 8px; }

.header__link {
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 500;
  color: #94a3b8;
  text-decoration: none;
  transition: all 0.15s;
}

.header__link:hover,
.header__link.nuxt-link-active {
  background: #2d3748;
  color: #e2e8f0;
}

.header__sep { color: #2d3748; padding: 0 4px; }
.header__link--bank { color: #60a5fa; }
.header__link--bank:hover, .header__link--bank.nuxt-link-active {
  background: rgba(59,130,246,0.1); color: #93c5fd;
}

.main {
  flex: 1;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  padding: 40px 24px;
}

.footer {
  text-align: center;
  padding: 20px;
  font-size: 0.8rem;
  color: #4a5568;
  border-top: 1px solid #1a1d2e;
}

.footer code {
  background: #1a1d2e;
  padding: 2px 6px;
  border-radius: 4px;
}
</style>
