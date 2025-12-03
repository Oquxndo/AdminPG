import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import ImgFondo from "./ImgFondo";
import SectionHeader from "./SectionHeader";
<<<<<<< HEAD
import imagen from '../../public/img/imagen.png'
import Footer from "./SectionFooter";
import BotonSecundary from "./BotonSecundary";
import { useNavigate } from "react-router-dom";
=======
import SectionImg from "./SectionImg";
import SectionFooter from './SectionFooter'
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b


export default function Index() {
    const navigate = useNavigate();
    return (
        <>
            <SectionHeader>
                <div className="ml-2">
                    <Logo />
                </div>

                <div className="flex space-x-2">
                    <BotonSecundary textoBtn="Registrate" onClick={() => navigate("/registro")} />
                    <BotonSecundary textoBtn="Iniciar sesión" onClick={() => navigate("/login")} />
                </div>
            </SectionHeader>

<<<<<<< HEAD
                <ImgFondo>
                    <img src={imagen} alt={"Imagen de fondo"} className="w-full h-full object-cover" />
                    <div className="absolute text-center text-white mt-60">
=======
            {/* <SectionImg> */}
                <ImgFondo>
                    <img src="/img/imagen.png" alt="Imagen de fondo" className="w-full h-full object-cover " />
                    <div className="absolute text-center text-white flex flex-col mt-60">
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
                        <h1 className="text-3xl font-bold">¡Bienvenido a AdminPG!</h1>
                        <p className="text-xl font-semibold">Tu plataforma de administración</p>
                    </div>
                </ImgFondo>
<<<<<<< HEAD

            <Footer />
=======
            {/* </SectionImg> */}

            <SectionFooter/>
>>>>>>> c513ea1ebe9bc0d2bfc4ba75322267559299fb1b
        </>
    )
}