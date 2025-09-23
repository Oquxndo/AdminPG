import BotonSecundary from './BotonSecundary'
import SectionHeader from './SectionHeader'
import Logo from './Logo'
import ImgFondo from './ImgFondo'
import imagen from '../../public/img/imagen.png'
import Footer from './SectionFooter'
import FormLogin from './FormLogin'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';


export default function PageLogin() {
    const [usuario, setUsuario] = useState(null);
    const navigate = useNavigate();

    const handleLogin = (user) => {
        setUsuario(user);
        // verficamos el rol y redirigimos
        if (user.rol === 'residente') {
            navigate('/residente');
        } else if (user.rol === 'admin') {
            navigate('/admin');
        } else {
            navigate('/login');
        }
    }

    return (
        <>
            <SectionHeader>
                <div className="ml-2">
                    <Logo />
                </div>
                <div className="flex space-x-2">
                    <BotonSecundary textoBtn="Inicio" onClick={() => window.location.href = "/"} />
                    <BotonSecundary textoBtn="Registrate" onClick={() => window.location.href = "/registro"} />                </div>
            </SectionHeader>
            <ImgFondo>
                <img src={imagen} alt="Imagen de fondo" className="w-full h-screen object-cover brightness-75" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">

                    <FormLogin onLogin={handleLogin} />

                </div>
            </ImgFondo>

            {/* <SectionFooter /> */}
        </>
    )
}