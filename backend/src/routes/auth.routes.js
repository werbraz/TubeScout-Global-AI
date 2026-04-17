// routes/auth.routes.js
const router = require('express').Router();
const { protect } = require('../middleware/auth');
const { register, login, getMe, updateApiKeys } = require('../controllers/auth.controller');

router.post('/register',  register);
router.post('/login',     login);
router.get('/me',         protect, getMe);
router.put('/api-keys',   protect, updateApiKeys);

module.exports = router;
