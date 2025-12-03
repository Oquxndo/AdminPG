const jwt = require('jsonwebtoken');
require('dotenv').config();

<<<<<<< HEAD
module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: "Token requerido" });

    const token = authHeader.split(' ')[1]; // ← CORREGIDO: usar espacio
    if (!token) return res.status(401).json({ message: 'Token dañado' });
=======
exports.verifyToken = (req, res, next) => {
    const token = req.headers["authorization"]?.split(" ")[1];
    if (!token) return res.status(403).json({ msg: "Token requerido" });
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = payload;
        next();
    } catch (err) {
        return res.status(401).json({ msg: "Token inválido o expirado" });
    }
};
