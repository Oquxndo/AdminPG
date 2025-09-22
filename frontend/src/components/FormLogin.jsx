import Formulario from "./Form";
import Swal from "sweetalert2";
import useService from "../services/useService";

export default function FormLogin({ onLogin }) {
    const campos = [
        { nombre: "email", label: "Correo", tipo: "email", placeholder: "Tu correo", requerido: true },
        { nombre: "contraseña", label: "Contraseña", tipo: "password", placeholder: "Tu contraseña", requerido: true }
    ]

    const manejarEnvio = async (valores) => {

        try {
            const { email, contraseña } = valores;
            const response = await useService.login(email, contraseña);
            localStorage.setItem('token', response.token);
            localStorage.setItem('usuario', JSON.stringify(response.user));
            // Llama al padre para que redirija
            if (typeof onLogin === 'function') {
                onLogin(response.user);
            }
        } catch (error) {
            const mensaje = error?.response?.data?.message || error.message;
            if (mensaje === 'Usuario no encontrado') {
                Swal.fire({
                    icon: 'error',
                    title: 'Error de login',
                    text: 'Usuario no encontrado',
                    timer: 3000,
                    timerProgressBar: true,
                });
            }
            if (mensaje === 'Credenciales inválidas') {
                Swal.fire({
                    icon: 'error',
                    title: 'Error de login',
                    text: 'Credenciales inválidas',
                    timer: 3000,
                    timerProgressBar: true,
                });
            }

            if (mensaje === 'Faltan campos requeridos') {
                Swal.fire({
                    icon: 'error',
                    title: 'Error de login',
                    text: 'Faltan campos requeridos',
                    timer: 3000,
                    timerProgressBar: true,
                });
            }

            console.error(error);
            Swal.fire({
                icon: 'error',
                title: 'Error de login',
                text: 'Error en el login',
                timer: 3000,
                timerProgressBar: true,
            });
        }
    }

    return (
        <Formulario
            titulo="Iniciar Sesión"
            campos={campos}
            onSubmit={manejarEnvio}
            textoBoton="Entrar"

        />
    )
}