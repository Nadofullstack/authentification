const express = require('express');
const router = express.Router();
const { register, login, logout, refresh, userInfo } = require('../controllers/auth.controller.js')

router.post('/register', register);

router.post('/login', login);
router.post('/logout', logout);

router.post('/refresh', refresh);
router.get('/userinfo',userInfo)
module.exports = router;