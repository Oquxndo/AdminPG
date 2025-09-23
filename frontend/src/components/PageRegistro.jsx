import React from "react";
import ImgFondo from "./ImgFondo";
import FormRegistro from "./FormRegistro";
import SectionHeader from "./SectionHeader";
import Logo from "./Logo";
import BotonSecundary from "./BotonSecundary";
import imagen from "../../public/img/imagen.png";
import Footer from "./SectionFooter";
import { Navigate, useNavigate } from "react-router-dom";

function PageRegistro() {
    const navigate = useNavigate();
    return (
        <>
        {/*  */}
            <SectionHeader>
                <div className="ml-2">
                    <Logo />
                </div>
                <div className="flex space-x-2">
                    <BotonSecundary textoBtn="Inicio" onClick={() => navigate("/")} />
                    <BotonSecundary textoBtn="Iniciar sesión" onClick={() => navigate("/login")} />
                </div>
            </SectionHeader>

            <ImgFondo>
                <img src={imagen} alt="Imagen de fondo" className="w-full h-auto object-cover brightness-75" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <FormRegistro onSave={()=>console.log('Registro exxitoso')} />
                </div>
            </ImgFondo>

            <Footer/>

        </>
    );
}

export default PageRegistro;