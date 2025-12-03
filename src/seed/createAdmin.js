const bcrypt = require("bcrypt");
require("dotenv").config();
const sequelize = require("../config/db").sequelize; // Ajusta si exportaste diferente
const Usuario = require("../models/Usuario");
const Administrador = require("../models/Administrador");

(async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Conexión establecida.");

        // ⚠️ Sincroniza modelos solo en desarrollo. En producción usa migraciones.
        await sequelize.sync();

        // Usa variables de entorno o valores por defecto
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;
        const nombre = process.env.ADMIN_NOMBRE;

        // Verifica si ya existe el usuario
        const existente = await Usuario.findOne({ where: { email } });
        if (existente) {
            console.log(`ℹ️ Admin ya existe con email: ${email}`);
            process.exit(0);
        }

        // Hashea la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Crea el usuario con rol admin
        const usuario = await Usuario.create({
            nombre,
            email,
            password: hashedPassword,
            rol: "admin",
        });

        // Crea el registro en Administradores relacionado
        await Administrador.create({
            usuario_id: usuario.id,
            cargo: "Administrador principal",
            telefono: "3001234567",
            direccion_oficina: "Calle 123, Ciudad",
            fecha_ingreso: new Date(),
            estado: "activo",
            notas: "Admin inicial creado por seed",
        });

        console.log(`✅ Admin creado correctamente: ${email}`);
        console.log("➡️  Usa estas credenciales para iniciar sesión:");
        console.log(`   Email: ${email}`);
        console.log(`   Password: ${password}`);
        process.exit(0);
    } catch (error) {
        console.error("❌ Error creando admin:", error);
        process.exit(1);
    }
})();
