const express = require('express');
const cors = require('cors');
const { connectDB, sequelize } = require('./src/config/db');
const userRoutes = require('./src/routes/userRoutes');
<<<<<<< HEAD
const adminRoutes = require('./src/routes/adminRoutes');
const Usuario = require('./src/models/user');
const Residente = require('./src/models/resident');
const Administrador = require('./src/models/admin');

require('dotenv').config();
=======
const servicioRoutes = require('./src/routes/servicioRoutes'); // NUEVO
const pagoRoutes = require('./src/routes/pagoRoutes');
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
<<<<<<< HEAD
app.use(express.json());
// // logger simple - ponlo arriba de app.use('/api', userRoutes);
// app.use((req, res, next) => {
//     console.log(`${new Date().toISOString()} -> ${req.method} ${req.originalUrl}`);
//     next();
// });
app.use('/api', userRoutes); // rutas de autenticacion y usuarios
app.use('/api/admin', adminRoutes); // rutas de administracion
connectDB();
=======
// Guardar el body RAW para facilitar debug de errores de parseo JSON
app.use(express.json({
    verify: (req, res, buf, encoding) => {
        try {
            req.rawBody = buf.toString(encoding || 'utf8');
        } catch (e) {
            req.rawBody = '';
        }
    }
}));

// Rutas
app.use('/api', userRoutes);
app.use('/api/servicios', servicioRoutes); // NUEVO
app.use('/api/pagos', pagoRoutes);
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

// Conectar y sincronizar con la base de datos solo si hay credenciales configuradas
if (process.env.DB_NAME && process.env.DB_USER) {
    connectDB();

    // Sincronizar modelos con la base de datos
        (async () => {
            try {
                await sequelize.sync({ alter: true });
                console.log("Modelos sincronizados con la base de datos. ✅");
            } catch (err) {
                // Detectar error conocido de MySQL al intentar crear demasiados índices
                const msg = err && (err.sqlMessage || err.message || '');
                if (msg && msg.includes('Too many keys specified')) {
                    console.warn('Fallo al aplicar ALTER por límite de índices (ER_TOO_MANY_KEYS). Reintentando sin alter para evitar cambios de esquema.');
                    try {
                        await sequelize.sync();
                        console.log('Modelos sincronizados sin ALTER. Arranque completado. ✅');
                    } catch (err2) {
                        console.error('Error al sincronizar modelos (fallback sin alter):', err2);
                    }
                } else {
                    console.error('Error al sincronizar modelos:', err);
                }
            }
        })();
} else {
    console.warn("Variables de entorno de la BD no detectadas. Se omitirá la conexión/sincronización con la base de datos.");
}

<<<<<<< HEAD

// verificar conexion a la base de datos
=======
// Verificar conexión a la base de datos
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
app.get('/api/test', (req, res) => {
    res.json('API funcionando correctamente! 🚀');
});

<<<<<<< HEAD
// middleware de errores (al final)
app.use((err, req, res, next) => {
    console.error('Uncaught error:', err.stack || err);
    res.status(err.status || 500).json({ message: err.message || 'Error interno', stack: err.stack });
});

=======
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
app.listen(PORT, async () => {
    console.log(`Servidor escuchando http://localhost:${PORT} 🚀`);
});

// Middleware de manejo de errores: capturar errores de parseo JSON (body-parser)
app.use((err, req, res, next) => {
    if (err && err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        console.error('Error de parseo JSON en la petición:', err.message);
        console.error('Raw body recibido:', req.rawBody);
        const payload = { error: 'Malformed JSON' };
        if (process.env.NODE_ENV !== 'production') payload.rawBody = req.rawBody;
        return res.status(400).json(payload);
    }
    next(err);
});