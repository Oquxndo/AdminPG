const express = require('express');
const cors = require('cors');
const { connectDB, sequelize } = require('./src/config/db');
const userRoutes = require('./src/routes/userRoutes');
const adminRoutes = require('./src/routes/adminRoutes');
const Usuario = require('./src/models/user');
const Residente = require('./src/models/resident');
const Administrador = require('./src/models/admin');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());
// // logger simple - ponlo arriba de app.use('/api', userRoutes);
// app.use((req, res, next) => {
//     console.log(`${new Date().toISOString()} -> ${req.method} ${req.originalUrl}`);
//     next();
// });
app.use('/api', userRoutes); // rutas de autenticacion y usuarios
app.use('/api/admin', adminRoutes); // rutas de administracion
connectDB();

// sincronizar modelos con la base de datos
sequelize.sync({ alter: true })
    .then(() => console.log("Modelos sincronizados con la base de datos. ✅"))
    .catch(err => console.error("Error al sincronizar modelos:", err));



// verificar conexion a la base de datos
app.get('/api/test', (req, res) => {
    res.json('API funcionando correctamente! 🚀');
});

// middleware de errores (al final)
app.use((err, req, res, next) => {
    console.error('Uncaught error:', err.stack || err);
    res.status(err.status || 500).json({ message: err.message || 'Error interno', stack: err.stack });
});

app.listen(PORT, async () => {
    console.log(`Servidor escuchando http://localhost:${PORT} 🚀`);
})