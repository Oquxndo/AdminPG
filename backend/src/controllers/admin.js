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

// exports.updateAdmin = async (req, res) => {
//     try {
//         const {id} = req.params;
//         const {nombre,email,contraseña,rol,cargo,telefono,direccion_oficina} = req.body;
//         const admin = await Administrador.findByPk(id);
//         if(!admin){
//             res.status(404).json({success: false, message: 'Administrador no encontrado', error})
//             return;
//         } 
//         actualizar campos del usuario
        
//     }
// }