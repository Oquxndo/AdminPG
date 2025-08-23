const User = require('../models/userModel');

exports.createUser = async (req, res) => {
    const { nombre, correo, contrasena, rol } = req.body;
    if (!nombre || !correo || !contrasena || !rol) {
        return res.status(400).send('Todos los campos son obligatorios');
    }
    try {
        const newUser = await User.create({nombre, correo, contrasena, rol});
        res.status(201).json(newUser);
    }
    catch (error) {
    console.error("Error creando usuario:", error);   
    if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).send("El email ya está registrado");
    }
    res.status(500).send("Error creando usuario");
  }
};

// Obtener todos los usuarios
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).json(users);
    } catch (error) {
        console.error("Error obteniendo usuarios:", error);
        res.status(500).send("Error obteniendo usuarios");
    }
};

// Actualizar usuario por ID
exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const { nombre, correo, contrasena, rol } = req.body;
    try {
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).send("Usuario no encontrado");
        }
        await user.update({ nombre, correo, contrasena, rol });
        res.status(200).json(user);
    } catch (error) {
        console.error("Error actualizando usuario:", error);
        res.status(500).send("Error actualizando usuario");
    }
};

// Eliminar usuario por ID
exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).send("Usuario no encontrado");
        }
        await user.destroy();
        res.status(200).send("Usuario eliminado correctamente");
    } catch (error) {
        console.error("Error eliminando usuario:", error);
        res.status(500).send("Error eliminando usuario");
    }
};