const express = require('express');
const user = require('../controllers/user');
const router = express.Router();
const auth = require('../middlewares/auth');

router.post('/registro', user.createUser);
router.get('/usuarios', user.getAllUsers);
router.get('/usuarios/:id', user.getUserById);
router.put('/usuarios/:id', user.updateUser);
router.delete('/usuarios/:id', user.deleteUser);
router.post('/login', user.Login);
router.get('/me', user.me); // ruta para hacer las peticiones de la informacion del usuario 👌


module.exports = router;