import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import ImgFondo from "./ImgFondo";
import SectionHeader from "./SectionHeader";
import imagen from '../../public/img/imagen.png'
import Footer from "./SectionFooter";
import BotonSecundary from "./BotonSecundary";
import { useNavigate } from "react-router-dom";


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

                <ImgFondo>
                    <img src={imagen} alt={"Imagen de fondo"} className="w-full h-full object-cover" />
                    <div className="absolute text-center text-white mt-60">
                        <h1 className="text-3xl font-bold">¡Bienvenido a AdminPG!</h1>
                        <p className="text-xl font-semibold">Tu plataforma de administración</p>
                    </div>
                </ImgFondo>

            <Footer />
        </>
    )
}