const express = require('express');
const user = require('../controllers/user');
const router = express.Router();
const authToken = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/rolMiddleware');


// rutas que no requiren token
router.post('/login', user.login);
router.post('/registro', user.createUser);

// rutas protegidas que si requiren token
router.get('/me', authToken, user.me); // ruta para hacer las peticiones de la informacion del usuario 👌
// router.get('/usuarios', authToken, roleMiddleware(['admin']), user.getAllUsers); // solo los administradores pueden ver todos los usuarios
router.get('/usuarios/:id', authToken, user.getUserById);
router.put('/usuario/:id', authToken, user.updateUser);
router.delete('/usuario/:id', authToken, user.deleteUser);

module.exports = router;