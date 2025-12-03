import axios from 'axios';
import api from './api';

<<<<<<< HEAD
const API_URL = "http://localhost:3000/api" // Asegúrate de que esta URL coincida con tu backend

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 5000,
})

// 🔑 Interceptor para incluir el token en todas las peticiones protegidas
apiClient.interceptors.request.use((config) => {
    const token = localStorage.getItem("token"); // Guarda tu JWT en localStorage tras login
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const useService = {
    // getUsers: async () => {
    //     try {
    //         const response = await apiClient.get('/usuarios');
    //         return response.data
    //     } catch (error) {
    //         console.error("Error fetching users: ", error);
    //         throw error.response?.data?.message || error.message || "Error desconocido al obtener usuarios";
    //     }
    // },

    getUserById: async (id) => {
        try {
            const response = await apiClient.get(`/usuarios/${id}`);
=======
// En Vite las variables de entorno públicas deben empezar con VITE_
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const useService = {
    // Login: espera (email, contrasena)
    login: async (email, contrasena) => {
        try {
            const response = await axios.post(`${API_URL}/login`, {
                email,
                contrasena,
            });

            // El backend devuelve { msg, token, usuario } (sin campo `success`),
            // así que guardamos el token siempre que exista.
            if (response.data && response.data.token) {
                // Guardar token y usuario
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('Usuario', JSON.stringify(response.data.usuario || {}));
            }

>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
            return response.data;
        } catch (error) {
            console.error('Error en login:', error);
            // El backend puede devolver { error: '...', msg: '...' }
            const backendMsg = error.response?.data?.message || error.response?.data?.error || error.response?.data?.msg;
            throw backendMsg || error.message || 'Error al iniciar sesión';
        }
    },

    // Registro de usuario
    createUser: async (userData) => {
        try {
            const response = await axios.post(`${API_URL}/registro`, userData);

            return response.data;
        } catch (error) {
            console.error('Error en createUser:', error);
            throw error.response?.data?.message || error.message || 'Error al registrar usuario';
        }
    },

    // Obtener todos los usuarios
    getAllUsers: async () => {
        try {
            const response = await api.get('/usuarios');
            return response.data.data;
        } catch (error) {
            console.error('Error al obtener usuarios:', error);
            throw error.response?.data?.message || 'Error al obtener usuarios';
        }
    },

    // Obtener usuario por ID
    getUserById: async (id) => {
        try {
            const response = await api.get(`/usuarios/${id}`);
            return response.data.data;
        } catch (error) {
            console.error('Error al obtener usuario:', error);
            throw error.response?.data?.message || 'Error al obtener usuario';
        }
    },

    // Actualizar usuario
    updateUser: async (id, userData) => {
        try {
<<<<<<< HEAD

            const response = await apiClient.put(`/usuario/${id}`, userData);
            return response.data; // Backend devuelve un mensaje
=======
            const response = await api.put(`/usuarios/${id}`, userData);
            return response.data;
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
        } catch (error) {
            console.error('Error al actualizar usuario:', error);
            throw error.response?.data?.message || 'Error al actualizar usuario';
        }
    },

    // Eliminar usuario
    deleteUser: async (id) => {
        try {
<<<<<<< HEAD
            const response = await apiClient.delete(`/usuario/${id}`);
            return response.data; // Backend devuelve un mensaje
=======
            const response = await api.delete(`/usuarios/${id}`);
            return response.data;
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
        } catch (error) {
            console.error('Error al eliminar usuario:', error);
            throw error.response?.data?.message || 'Error al eliminar usuario';
        }
    },

<<<<<<< HEAD
    // 🔑 Login (no necesita token)
    login: async (email, contraseña) => {
        const response = await apiClient.post('/login', { email, contraseña });
        // Guarda el token en localStorage para usarlo en futuras peticiones
        localStorage.setItem("token", response.data.token);
        return response.data;
    },

    // Cerrar sesión
    logout: () => {
        localStorage.removeItem("token");
    },


    // 👤 Obtener información del usuario logueado (usa el token)
    getProfile: async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await apiClient.get('/me', {
                headers: { Authorization: `Bearer ${token}` }
            });
            return response.data;
        } catch (error) {
            console.error("Error obteniendo perfil:", error);
            throw error.response?.data?.message || "Error desconocido al obtener perfil";
        }
    }
}
=======
    // Cerrar sesión
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('Usuario');
    },
};

>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
export default useService;