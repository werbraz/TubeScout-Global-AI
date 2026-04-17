// routes/youtube.routes.js
const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { getTrending, searchVideos } = require('../controllers/youtube.controller');

router.get('/trending', protect, getTrending);
router.get('/search',   protect, searchVideos);

module.exports = router;
