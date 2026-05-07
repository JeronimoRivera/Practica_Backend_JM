const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validacionMiddleware = require('../middlewares/validacionMiddleware');
const { registroSchema, loginSchema } = require('../validators/authValidator');

router.post('/register', validacionMiddleware(registroSchema, 'body'), authController.registro);
router.post('/login', validacionMiddleware(loginSchema, 'body'), authController.login);

module.exports = router;
