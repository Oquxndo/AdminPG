const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const Usuario = require("./Usuario"); // Importamos para definir la relación

const Administrador = sequelize.define(
    "Administrador",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        usuario_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: Usuario,
                key: "id",
            },
        },
        cargo: {
            type: DataTypes.STRING(100),
            allowNull: true,
        },
        telefono: {
            type: DataTypes.STRING(20),
            allowNull: true,
        },
        direccion_oficina: {
            type: DataTypes.STRING(255),
            allowNull: true,
        },
        fecha_ingreso: {
            type: DataTypes.DATEONLY,
            allowNull: true,
        },
        estado: {
            type: DataTypes.ENUM("activo", "inactivo", "suspendido"),
            defaultValue: "activo",
        },
        notas: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
    },
    {
        tableName: "Administradores",
        timestamps: false, // Cambia a true si quieres createdAt/updatedAt
    }
);

// 🔗 Definir la relación con Usuario
Usuario.hasOne(Administrador, {
    foreignKey: "usuario_id",
    onDelete: "CASCADE",
    onUpdate: "CASCADE",
});

Administrador.belongsTo(Usuario, {
    foreignKey: "usuario_id",
});

module.exports = Administrador;
