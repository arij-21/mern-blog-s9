import express from 'express';
import rateLimit from 'express-rate-limit';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle } from '../services/geminiService.js';

const router = express.Router();

// Défi 2 : max 10 requêtes par minute et par adresse IP sur /draft
const draftLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Trop de demandes a l assistant IA. Reessayez dans une minute.' }
});

// 1. POST /api/ai/draft (protégée par JWT + limitée)
router.post('/draft', draftLimiter, protect, async (req, res) => {
  const { titre, ton } = req.body;
  if (!titre || titre.trim().length < 3) {
    return res.status(400).json({ message: 'Titre requis (3 caracteres min).' });
  }
  try {
    const brouillon = await genererBrouillon(titre.trim(), ton);
    res.status(200).json({ brouillon });
  } catch (err) {
    res.status(502).json({ message: 'Erreur lors de la generation Gemini.' });
  }
});

// 2. POST /api/ai/summarize (synthèse JSON en 3 points clés)
router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body;
  if (!contenu || contenu.trim().length < 30) {
    return res.status(400).json({ message: 'Contenu trop court pour un resume.' });
  }
  try {
    const synthese = await resumerArticle(titre || 'Article MERN', contenu.trim());
    res.status(200).json(synthese);
  } catch (err) {
    res.status(502).json({ message: 'Erreur lors de la synthese Gemini.' });
  }
});

export default router;
