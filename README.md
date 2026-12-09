# MERN Seance 9 — Archive de Rattrapage (Pour Absents de la Seance 8)

> **Etudiants presents a la Seance 8 :** continuez directement sur **votre propre projet de la Seance 8**
> en executant `npm install @google/genai dotenv mongoose` et en suivant le guide
> `S9_Seance_Interactive.pdf` pas a pas.
>
> **Etudiants absents a la Seance 8 :** utilisez ce dossier starter qui reprend la base S8 (Redux + JWT) prete a demarrer.

## Etape 0 : Cle API Google Gemini 100% Gratuite (Free Tier — sans carte bancaire)
1. Ouvrez https://aistudio.google.com/apikey avec un compte Google (Gmail).
2. Cliquez sur **Create API key** -> *Create API key in new project*, puis copiez la cle (`AIzaSy...`).
3. Copiez `.env.example` en `.env` a la racine et collez :
   ```env
   GEMINI_API_KEY=AIzaSy...
   GEMINI_MODEL=gemini-3.5-flash-lite
   ```
   *(Modele `gemini-3.5-flash-lite` = 100% gratuit sur le Free Tier, rapide et compatible JSON structure. Sans cle, mode demo hors-ligne automatique.)*

## Vos Missions (suivez S9_Seance_Interactive.pdf)
1. **Creer manuellement** `server/services/geminiService.js` (`gemini-3.5-flash-lite`, prompt structure 5 piliers + JSON `response_format`).
2. **Creer manuellement le routeur IA** `server/routes/aiRoutes.js` (`POST /draft` + `POST /summarize`) et le monter dans `server/server.js` via `app.use('/api/ai', aiRoutes)`.
3. **Connecter les 2 pages React** (`src/pages/ArticleCreate.jsx` et `src/pages/ArticleDetail.jsx`).
4. **Preparer et deployer en Cloud** (`VITE_API_URL`, `vercel.json`, `CORS_ORIGINS`, `/api/health`, GitHub -> Atlas -> Render -> Vercel).

---

## Défi 3 — Mes URLs en ligne (à compléter après le déploiement)

- API Express (Render) : https://VOTRE-API.onrender.com/api/health
- Application React (Vercel) : https://VOTRE-APP.vercel.app
