import axios from 'axios';
import { updateUser } from '../../../backend/src/controllers/user';

const API_URL = 'http://localhost:3000/api';

// hacemos la conexion al backend 
const apiAdmin = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 5000
});

// hacemos las rutas con las peticiones del fronten al backend
const adminService = {
    getUsers: async () => {
        try {
            const response = await apiAdmin.get('/admin/usuarios');
            return response.data
        } catch (error) {
            console.error('Error al traer los usuarios')
            throw error.response?.data?.message || error.message || "Error desconocido al obtener usuarios";
        }
    },

    deleteUser: async (id) => {
        try {
            const response = await apiClient.delete(`/admin/${id}`);
            return response.data; // Backend devuelve un mensaje
        } catch (error) {
            console.error(`Error deleting user with ID ${id}:`, error);
            throw error.response?.data?.message || error.message || `Error desconocido al eliminar usuario con ID ${id}`;
        }
    },

}

export default adminService;