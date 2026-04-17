// routes/ai.routes.js
const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { analyzeVideos, getAvailableModels } = require('../controllers/ai.controller');

router.get('/models',   protect, getAvailableModels);
router.post('/analyze', protect, analyzeVideos);

module.exports = router;
