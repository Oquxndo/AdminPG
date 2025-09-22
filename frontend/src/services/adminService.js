import axios from 'axios';

const API_URL = 'http://localhost:3000/api/admin';

// hacemos la conexion al backend 
const apiAdmin = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 5000
});

// Función para obtener el token guardado en localStorage
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
};

// hacemos las rutas con las peticiones del fronten al backend
const adminService = {
    getUsers: async () => {
        try {
            const response = await apiAdmin.get('/usuarios', getAuthHeaders());
            return response.data
        } catch (error) {
            console.error('Error al traer los usuarios')
            throw error.response?.data?.message || error.message || "Error desconocido al obtener usuarios";
        }
    },

    deleteUser: async (id) => {
        try {
            const response = await apiAdmin.delete(`/usuario/${id}`, getAuthHeaders());
            return response.data; // Backend devuelve un mensaje de confirmacion
        } catch (error) {
            console.error(`Error deleting user with ID ${id}:`, error);
            throw error.response?.data?.message || error.message || `Error desconocido al eliminar usuario con ID ${id}`;
        }
    },

    updateAdmin: async (id, adminData) => {
        try {
            const response = await apiAdmin.put(`/admin/${id}`, adminData, getAuthHeaders());
            return response.data; // Backend devuelve el usuario actualizado
        } catch (error) {
            console.error(`Error updating admin with ID ${id}:`, error);
            throw error.response?.data?.message || error.message || `Error desconocido al actualizar administrador con ID ${id}`;
        }
    }

}

export default adminService;