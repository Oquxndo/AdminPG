const express = require('express');
const userController = require('../controllers/user');
// const authController = require('../controllers/auth');
const authMiddleware = require('../middlewares/auth');
const adminController = require('../controllers/admin');
const roleMiddleware = require('../middlewares/rolMiddleware');


const app = express();
const router = express.Router();

app.get("/api/admin", authMiddleware, (req, res) => {
    if (req.user.rol !== "admin") {
        return res.status(403).json({ msg: "Acceso denegado" });
    }
    res.json({ msg: `Bienvenido administrador ${req.user.nombre}` });
});

// 📌 Rutas protegidas para administradores
router.get('/usuarios', authMiddleware, roleMiddleware(['admin']), adminController.getUsers);
router.delete('/usuarios/:id', authMiddleware, roleMiddleware(['admin']), userController.deleteUser);
// router.put('/administradores/:id', authMiddleware, roleMiddleware(['admin']), adminController.updateAdmin);

module.exports = router;