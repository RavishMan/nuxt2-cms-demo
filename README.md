# Nuxt 2 CMS Demo

Nuxt **2.17.3** demo: Strapi + Directus с двумя подходами к скрытию секретов.

## Страницы

| URL | Подход |
|---|---|
| `/strapi-direct` | asyncData → Strapi напрямую |
| `/strapi-server` | asyncData → serverMiddleware → Strapi |
| `/directus-server` | asyncData → serverMiddleware → Directus |
| `/directus-direct` | asyncData → Directus напрямую |

## Ключевые отличия от Nuxt 4

| | Nuxt 2 | Nuxt 4 |
|---|---|---|
| Серверный слой | `serverMiddleware` | Nitro |
| Конфиг | `privateRuntimeConfig` | `runtimeConfig` |
| Fetch | `node-fetch` вручную | встроенный `$fetch` |
| API файлы | `server-middleware/*.js` | `server/api/*.ts` |

## Запуск

```bash
cp .env.example .env
# заполни значения
npm install
npm run build
npm start
```
