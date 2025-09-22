const bcrypt = require('bcrypt');
const Usuario = require('../models/user');
const Residente = require('../models/resident');
const jwt = require('jsonwebtoken');
const { sequelize } = require('../config/db');

// aca creamos un nuevo usuario y residente
exports.createUser = async (req, res) => {
    const t = await sequelize.transaction(); // hacemos que cada registro se quede a la espera hast no ser confirmado
    const { nombre, email, contraseña, telefono, propiedad_id } = req.body;
    try {

        // Validar que todos los campos requeridos estén presentes
        if (!nombre || !email || !contraseña || !telefono || !propiedad_id) {
            res.status(400).json({ success: false, message: "Faltan campos requeridos" });
            return;
        }

        // verificar si el email ya existe
        const existingUser = await Usuario.findOne({ where: { email } })

        if (existingUser) {
            res.status(400).json({ success: false, message: "Email ya registrado" });
            return;
        }

        // encriptar la contraseña
        const hashedPassword = await bcrypt.hash(contraseña, 10);

        // crear usuario con rol residente
        const usuario = await Usuario.create({
            nombre,
            email,
            contraseña: hashedPassword,
        }, { transaction: t }); // ponemos a espera el registro hasta que se confirme => t.commit();

        // crear el residente asociado al usuario
        const residente = await Residente.create({
            telefono,
            propiedad_id,
            usuario_id: usuario.id
        }, { transaction: t }); // ponemos a espera el registro hasta que se confirme => t.commit();

        // con esto confirmamos que salio bien y que se hagan los registros en ambas bases de datos 
        await t.commit(); // todo esta bien y confirma los registros

        res.status(201).json({ success: true, message: "Residente registrado exitosamente", data: { usuario, residente } });

    } catch (error) {
        // Si hay error en uno de los registros revierte ambos registro
        await t.rollback(); // si ocurre un error en una de las 2 operaciones revierte la otra que estaba bien
        console.error("Error al registrar residente:", error);
        res.status(500).json({ success: false, message: "Error al registrar residente", error });

    }
};

exports.getAllUsers = async (req, res) => {
    // creo rama de Harlinson Oquendo
    try {
        // aca obtenemos todos los usuarios con su residente asociado
        const users = await Usuario.findAll({
            include: { model: Residente }
        })
        res.status(200).json({ success: true, data: users });
    } catch (error) {

        console.error("Error al obtener usuarios:", error);
        res.status(500).json({ success: false, message: "Error al obtener usuarios", error });
    }
};

// aca obtenemos todos los usuarios con su residente asociado
exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Usuario.findByPk(id, {
            include: Residente
        });
        if (!user) {
            res.status(404).json({ success: false, message: "Usuario no encontrado" });
            return;
        }
        res.status(200).json({ success: true, data: user });
    } catch (error) {


        console.error("Error al obtener usuario:", error);
        res.status(500).json({ success: false, message: "Error al obtener usuario", error });
    }
};

// aca actualizamos un usuario y su residente asociado
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, contraseña, telefono, propiedad_id } = req.body;
        const user = await Usuario.findByPk(id);
        if (!user) {
            res.status(404).json({ success: false, message: "Usuario no encontrado" });
            return;
        }
        // actualizar campos del usuario
        user.nombre = nombre || user.nombre;
        user.email = email || user.email;
        if (contraseña) {
            user.contraseña = await bcrypt.hash(contraseña, 10);
        }
        await user.save();

        // actualizar campos del residente asociado
        const residente = await Residente.findOne({ where: { usuario_id: id } });
        if (residente) {
            residente.telefono = telefono || residente.telefono;
            residente.propiedad_id = propiedad_id || residente.propiedad_id;
            await residente.save();
        }
        res.status(200).json({ success: true, message: "Usuario actualizado exitosamente", data: { user, residente } });
    } catch (error) {
        console.error("Error al actualizar usuario:", error);
        res.status(500).json({ success: false, message: "Error al actualizar usuario", error });
    }
};

// aca eliminamos un usuario y su residente asociado
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Usuario.findByPk(id);
        if (!user) {
            res.status(404).json({ success: false, message: "Usuario no encontrado" });
            return;
        }
        await user.destroy();
        res.status(200).json({ success: true, message: "Usuario eliminado exitosamente" });
    } catch (error) {
        console.error("Error al eliminar usuario:", error);
        res.status(500).json({ success: false, message: "Error al eliminar usuario", error });
    }
};

exports.login = async (req, res) => {

    try {
        const { email, contraseña } = req.body;
        if (!email || !contraseña) {
            return res.status(400).json({ message: 'Faltan campos requeridos' });
        }

        const user = await Usuario.findOne({ where: { email } });
        if (!user) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }
        const match = await bcrypt.compare(contraseña, user.contraseña);
        if (!match) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        const token = jwt.sign({ id: user.id, nombre: user.nombre, rol: user.rol },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE || '2h' }
        );

        res.status(200).json({
            token,
            user: { id: user.id, nombre: user.nombre, email: user.email, rol: user.rol }
        });

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Error en el servidor', error })
    }
}

exports.me = async (req, res) => {
    // req.user viene del middleware JWT
    try {
        const user = await Usuario.findByPk(req.user.id, { attributes: ['id', 'nombre', 'email', 'rol'] });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor' });
    }
};