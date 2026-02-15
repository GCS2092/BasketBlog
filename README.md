# BasketBlog

Projet blog avec:
- Frontend Next.js dans `web`
- Backend Strapi + PostgreSQL dans `backend`

## Prerequis
- Node.js 20+
- npm
- PostgreSQL (base: `BasketBlog`)

## Structure
```
BasketBlog/
  web/       # Frontend Next.js
  backend/   # Strapi (API + admin)
```

## Etape 1 - Configurer la base de donnees
Dans `backend`, copier `.env.example` en `.env`, puis remplir:
- `DATABASE_HOST`
- `DATABASE_PORT`
- `DATABASE_NAME=BasketBlog`
- `DATABASE_USERNAME`
- `DATABASE_PASSWORD`

## Etape 2 - Lancer le backend (Strapi)
```
cd backend
npm run develop
```
Strapi demarre sur `http://localhost:1337`.

### Acces depuis un autre appareil (meme reseau)
1. Dans `backend/.env`, verifier:
```
HOST=0.0.0.0
PORT=1337
```
2. Trouver l'IP locale de ta machine (ex: `192.168.1.10`).
3. Ouvrir l'admin Strapi depuis un autre appareil:
```
http://192.168.1.10:1337/admin
```

Assure-toi que le pare-feu Windows autorise le port `1337`.

## Etape 3 - Lancer le frontend (Next.js)
Dans un autre terminal:
```
cd web
npm run dev -- --hostname 0.0.0.0 --port 3000
```
Le site demarre sur `http://localhost:3000`.

### Acces depuis un autre appareil (meme reseau)
Ouvre sur ton telephone/PC:
```
http://192.168.1.10:3000
```

Assure-toi que le pare-feu Windows autorise le port `3000`.

## Variables d'environnement frontend
Dans `web`, copier `.env.example` en `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:1337
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Notes
- Les secrets Strapi sont dans `backend/.env` (ne pas commit).
- La base `BasketBlog` existe deja: on la reutilise.
- Types de contenu: `Article`, `Category`, `Tag`, `Author` dans `backend/src/api`.

## Permissions API (public)
Dans Strapi:
- Settings → Users & Permissions → Roles → **Public**
- Autoriser `find` et `findOne` pour:
  - Article
  - Category
  - Tag
  - Author

## Pages frontend
- `/` accueil
- `/articles` liste + pagination
- `/articles/[slug]` detail d'article
- `/categories` / `/categories/[slug]`
- `/tags` / `/tags/[slug]`
- `/authors` / `/authors/[slug]`
