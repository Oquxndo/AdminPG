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

exports.updateAdmin = async (req, res) => {
    try {
        const {id} = req.params;
        const {nombre,email,contraseña,cargo,telefono,direccion_oficina} = req.body;
        const user = await Usuario.findByPk(id);
        if(!user){
            res.status(404).json({success: false, message: 'Administrador no encontrado'})
            return;
        } 
        // actualizar campos del usuario
        user.nombre = nombre || user.nombre;
        user.email = email || user.email;
        if(contraseña){
            user.contraseña = await bcrypt.hash(contraseña, 10);
        }
        await user.save();
        // actualizar campos del admin asociado
        const admin = await Administrador.findOne({where: {usuario_id: id}});
        if(admin){
            admin.cargo = cargo || admin.cargo;
            admin.telefono = telefono || admin.telefono;
            admin.direccion_oficina = direccion_oficina || admin.direccion_oficina;
            await admin.save();
        }
        res.status(200).json({success: true, message: 'Administrador actualizado exitosamente', data: {user, admin}});

    } catch(error){



        console.error("Error al actualizar administrador:", error);
        res.status(500).json({success: false, message: "Error al actualizar administrador", error});
    }
}

