const Usuario = require('../models/user');
const Administrador = require('../models/admin');
const Residente = require('../models/resident')


exports.getUsers = async (req,  res) => {
    try {
        // aca obtenemos todos los usuarios con su residente asociado
        const users = await Usuario.findAll({
            include: {model: Residente}
        })
        res.status(200).json({ success: true, data: users });
    } catch (error) {

        console.error("Error al obtener usuarios:", error);
        res.status(500).json({ success: false, message: "Error al obtener usuarios", error });
    }
};

