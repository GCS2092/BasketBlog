# Guide publication et contenu

Ce document explique comment ajouter du contenu dans Strapi et comment publier le site en ligne.

## 1) Ajouter du contenu en local
1. Demarrer Strapi:
```
cd backend
npm run develop
```
2. Ouvrir l'admin:
```
http://localhost:1337/admin
```
3. Creer:
- Categories
- Tags
- Auteurs
- Articles (lier category, tags, author + image)
4. Publier les articles (bouton Publish).

### Images pour un article
Tu as 2 possibilites:
- **Upload depuis ton appareil** (champ `cover` dans Article)
- **Image par URL** (champ `externalCoverUrl`)

Tu peux aussi ajouter plusieurs images par URL dans:
- `externalImages` (liste d'URL)

## Onboarding
Un contenu d'onboarding est cree automatiquement dans Strapi (single type).
Tu peux le modifier dans:
Content Manager → Onboarding

Il est affiche sur:
`/onboarding`

## 2) Mettre Strapi en ligne
Tu dois heberger Strapi sur un serveur (Railway, Render, VPS, etc.)

Variables d'environnement minimum (prod):
- HOST=0.0.0.0
- PORT=1337
- DATABASE_CLIENT=postgres
- DATABASE_HOST=...
- DATABASE_PORT=5432
- DATABASE_NAME=BasketBlog
- DATABASE_USERNAME=...
- DATABASE_PASSWORD=...
- DATABASE_SSL=false (ou true si ton host le demande)

Ensuite, tu accedes a l'admin Strapi sur ton domaine backend:
```
https://ton-backend.com/admin
```
Tu ajoutes et publies ton contenu exactement comme en local.

## 3) Mettre le frontend en ligne
Deployer Next.js (Vercel, Netlify, etc.)

Variable d'environnement:
```
NEXT_PUBLIC_API_URL=https://ton-backend.com
```

Le frontend lira automatiquement l'API Strapi en production.

## 4) Permissions publiques (obligatoire)
Dans Strapi:
Settings → Users & Permissions → Roles → Public
- Activer find + findOne pour:
  - Article
  - Category
  - Tag
  - Author

## 5) Resume rapide
- Tu ajoutes le contenu dans Strapi (local ou en ligne).
- Le site affiche automatiquement ce contenu.
