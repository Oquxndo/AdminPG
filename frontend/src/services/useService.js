import axios from 'axios';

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
            return response.data;
        } catch (error) {
            console.error(`Error fetching user with ID ${id}:`, error);
            throw error.response?.data?.message || error.message || `Error desconocido al obtener usuario con ID ${id}`;
        }
    },

    // Create a new user
    createUser: async (userData) => {
        try {
            const response = await apiClient.post('/registro', userData); // Axios serializa automáticamente a JSON
            return response.data;
        } catch (error) {
            console.error("Error creating user:", error);
            throw error.response?.data?.message || error.message || "Error desconocido al crear usuario";
        }
    },
    // Update an existing user
    updateUser: async (id, userData) => {
        try {

            const response = await apiClient.put(`/usuario/${id}`, userData);
            return response.data; // Backend devuelve un mensaje
        } catch (error) {
            console.error(`Error updating user with ID ${id}:`, error);
            throw error.response?.data?.message || error.message || `Error desconocido al actualizar usuario con ID ${id}`;
        }
    },
    // Delete a user
    deleteUser: async (id) => {
        try {
            const response = await apiClient.delete(`/usuario/${id}`);
            return response.data; // Backend devuelve un mensaje
        } catch (error) {
            console.error(`Error deleting user with ID ${id}:`, error);
            throw error.response?.data?.message || error.message || `Error desconocido al eliminar usuario con ID ${id}`;
        }
    },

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
export default useService;