const express = require('express');
const user = require('../controllers/user');
const userResumen = require('../controllers/userResumen');
const auth = require('../controllers/auth');
const router = express.Router();
const authToken = require('../middlewares/auth');
const roleMiddleware = require('../middlewares/rolMiddleware');

<<<<<<< HEAD

// rutas que no requiren token
router.post('/login', user.login);
router.post('/registro', user.createUser);

// rutas protegidas que si requiren token
router.get('/me', authToken, user.me); // ruta para hacer las peticiones de la informacion del usuario 👌
// router.get('/usuarios', authToken, roleMiddleware(['admin']), user.getAllUsers); // solo los administradores pueden ver todos los usuarios
router.get('/usuarios/:id', authToken, user.getUserById);
router.put('/usuario/:id', authToken, user.updateUser);
router.delete('/usuario/:id', authToken, user.deleteUser);
=======
// Rutas de autenticación
router.post('/login', auth.login);

// Rutas de usuarios
router.post('/registro', user.createUser);
router.get('/usuarios', user.getAllUsers);
router.get('/usuarios/resumen', userResumen.getUsuariosConResumen);
router.get('/usuarios/:id', user.getUserById);
router.put('/usuarios/:id', user.updateUser);
router.delete('/usuarios/:id', user.deleteUser);
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

module.exports = router;