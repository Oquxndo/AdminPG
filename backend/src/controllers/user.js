const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/user');
const Residente = require('../models/resident');
<<<<<<< HEAD
const jwt = require('jsonwebtoken');
const { sequelize } = require('../config/db');
=======
const Servicio = require('../models/servicio');
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

// Registro de usuario residente
exports.createUser = async (req, res) => {
    const t = await sequelize.transaction(); // hacemos que cada registro se quede a la espera hast no ser confirmado
    const { nombre, email, contraseña, telefono, propiedad_id } = req.body;
    try {
<<<<<<< HEAD

        // Validar que todos los campos requeridos estén presentes
        if (!nombre || !email || !contraseña || !telefono || !propiedad_id) {
            res.status(400).json({ success: false, message: "Faltan campos requeridos" });
            return;
=======
        const { nombre, email, contraseña, contrasena, password, telefono, torre, apartamento, genero } = req.body;
        const pwd = contraseña || contrasena || password;

        if (!nombre || !email || !pwd || !telefono || !torre || !apartamento) {
            return res.status(400).json({ 
                success: false, 
                message: "Faltan campos requeridos" 
            });
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
        }

        const existingUser = await Usuario.findOne({ where: { email } });

        if (existingUser) {
<<<<<<< HEAD
            res.status(400).json({ success: false, message: "Email ya registrado" });
            return;
        }

        // encriptar la contraseña
        const hashedPassword = await bcrypt.hash(contraseña, 10);

        // crear usuario con rol residente
=======
            return res.status(400).json({ 
                success: false, 
                message: "Email ya registrado" 
            });
        }

    const hashedPassword = await bcrypt.hash(pwd, 10);

>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
        const usuario = await Usuario.create({
            nombre,
            email,
            contraseña: hashedPassword,
        }, { transaction: t }); // ponemos a espera el registro hasta que se confirme => t.commit();

        const residente = await Residente.create({
            telefono,
            torre,
            apartamento,
            genero: genero || 'masculino',
            usuario_id: usuario.id
        }, { transaction: t }); // ponemos a espera el registro hasta que se confirme => t.commit();

        // con esto confirmamos que salio bien y que se hagan los registros en ambas bases de datos 
        await t.commit(); // todo esta bien y confirma los registros

<<<<<<< HEAD
        res.status(201).json({ success: true, message: "Residente registrado exitosamente", data: { usuario, residente } });
=======
        return res.status(201).json({ 
            success: true, 
            message: "Residente registrado exitosamente", 
            data: { usuario, residente } 
        });
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

    } catch (error) {
        // Si hay error en uno de los registros revierte ambos registro
        await t.rollback(); // si ocurre un error en una de las 2 operaciones revierte la otra que estaba bien
        console.error("Error al registrar residente:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Error al registrar residente", 
            error: error.message 
        });
    }
};

// Login
exports.login = async (req, res) => {
    try {
<<<<<<< HEAD
        // aca obtenemos todos los usuarios con su residente asociado
        const users = await Usuario.findAll({
            include: { model: Residente }
        })
        res.status(200).json({ success: true, data: users });
    } catch (error) {
=======
        const { email, contraseña, contrasena, password } = req.body;
        const pwd = contraseña || contrasena || password;
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b

        if (!email || !pwd) {
            return res.status(400).json({ 
                success: false, 
                message: "Email y contraseña son requeridos" 
            });
        }

        const usuario = await Usuario.findOne({ 
            where: { email },
            include: [{
                model: Residente,
                attributes: ['id', 'telefono', 'torre', 'apartamento', 'genero']
            }]
        });

        if (!usuario) {
            return res.status(401).json({ 
                success: false, 
                message: "Credenciales inválidas" 
            });
        }

    const contraseñaValida = await bcrypt.compare(pwd, usuario.contraseña);

        if (!contraseñaValida) {
            return res.status(401).json({ 
                success: false, 
                message: "Credenciales inválidas" 
            });
        }

        const token = jwt.sign(
            { id: usuario.id, email: usuario.email, rol: usuario.rol },
            process.env.JWT_SECRET || 'tu_secreto_jwt',
            { expiresIn: '24h' }
        );

        const usuarioData = {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            rol: usuario.rol
        };

        if (usuario.Residente) {
            usuarioData.residente_id = usuario.Residente.id;
            usuarioData.telefono = usuario.Residente.telefono;
            usuarioData.torre = usuario.Residente.torre;
            usuarioData.apartamento = usuario.Residente.apartamento;
            usuarioData.genero = usuario.Residente.genero;
        }

        return res.status(200).json({ 
            success: true, 
            message: "Login exitoso",
            token,
            usuario: usuarioData
        });

    } catch (error) {
        console.error("Error en login:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Error en el servidor", 
            error: error.message 
        });
    }
};

// Obtener todos los usuarios con sus datos de residente
exports.getAllUsers = async (req, res) => {
    try {
        const users = await Usuario.findAll({
            include: [{
                model: Residente,
                attributes: ['id', 'telefono', 'torre', 'apartamento', 'genero']
            }],
            attributes: { exclude: ['contraseña'] }
        });
        return res.status(200).json({ success: true, data: users });
    } catch (error) {
        console.error("Error al obtener usuarios:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Error al obtener usuarios", 
            error: error.message 
        });
    }
};

// Obtener usuario por ID
exports.getUserById = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Usuario.findByPk(id, {
            include: [{
                model: Residente,
                attributes: ['id', 'telefono', 'torre', 'apartamento', 'genero']
            }],
            attributes: { exclude: ['contraseña'] }
        });
        
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "Usuario no encontrado" 
            });
        }
        
        return res.status(200).json({ success: true, data: user });
    } catch (error) {
        console.error("Error al obtener usuario:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Error al obtener usuario", 
            error: error.message 
        });
    }
};

// Actualizar usuario
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, email, contraseña, contrasena, password, telefono, torre, apartamento, genero } = req.body;
        const pwd = contraseña || contrasena || password;
        
        const user = await Usuario.findByPk(id);
        
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "Usuario no encontrado" 
            });
        }
        
        user.nombre = nombre || user.nombre;
        user.email = email || user.email;
        
        if (pwd) {
            user.contraseña = await bcrypt.hash(pwd, 10);
        }
        
        await user.save();

        const residente = await Residente.findOne({ where: { usuario_id: id } });
        
        if (residente) {
            residente.telefono = telefono || residente.telefono;
            residente.torre = torre || residente.torre;
            residente.apartamento = apartamento || residente.apartamento;
            residente.genero = genero || residente.genero;
            await residente.save();
        }
        
        return res.status(200).json({ 
            success: true, 
            message: "Usuario actualizado exitosamente", 
            data: { user, residente } 
        });
    } catch (error) {
        console.error("Error al actualizar usuario:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Error al actualizar usuario", 
            error: error.message 
        });
    }
};

// Eliminar usuario
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Usuario.findByPk(id);
        
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: "Usuario no encontrado" 
            });
        }
        // Buscar residente asociado
        const residente = await Residente.findOne({ where: { usuario_id: id } });

        if (residente) {
            // Eliminar servicios asociados al residente para evitar violaciones de FK
            try {
                await Servicio.destroy({ where: { residente_id: residente.id } });
            } catch (err) {
                console.error('Error eliminando servicios asociados:', err);
                // continuar intentando eliminar residente/usuario, pero reportar el error si falla
            }

            // Eliminar el registro de Residente
            try {
                await residente.destroy();
            } catch (err) {
                console.error('Error eliminando residente asociado:', err);
                return res.status(500).json({ success: false, message: 'Error al eliminar residente asociado', error: err.message });
            }
        }

        // Finalmente eliminar el usuario
        await user.destroy();

        return res.status(200).json({ 
            success: true, 
            message: "Usuario eliminado exitosamente" 
        });
    } catch (error) {
        console.error("Error al eliminar usuario:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Error al eliminar usuario", 
            error: error.message 
        });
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