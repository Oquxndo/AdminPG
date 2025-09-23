
import SectionHeader from "./SectionHeader";
import Logo from "./Logo";
import BotonSecundary from "./BotonSecundary";
import ImgFondo from "./ImgFondo";
import imagen from "../../public/img/imagen.png";
import Footer from "./SectionFooter";
import { useNavigate } from "react-router-dom";
import useService from "../services/useService";

export default function PageResidente({ children }) {
    const navigate = useNavigate();

    const manejarLogout = () => {
        useService.logout();
        navigate('/')
    }


    return (
        <>
            {/* HEADER */}
            <SectionHeader>
                <Logo />
                <BotonSecundary textoBtn="Cerrar sesión" onClick={manejarLogout} />
            </SectionHeader>

            {/* CONTENIDO PRINCIPAL */}
            <ImgFondo>
                <img
                    src={imagen}
                    alt="Imagen de fondo"
                    className="w-full h-auto object-cover brightness-75"
                />

                <div className="absolute mt-2">
                    <div className="justify-between bg-white p-3 rounded-lg shadow-lg w-350 flex flex-row items-center">
                        <p>BIENVENID@S NOMBRE!</p>
                        <div className="flex gap-2 justify-between">
                            <BotonSecundary textoBtn="Actualizar info" onClick={() => window.location.href = "/misdatos"} />
                            <BotonSecundary textoBtn="Estado" onClick={() => window.location.href = "/mispagos"} />
                            <BotonSecundary textoBtn="#Propiedad" onClick={() => window.location.href = "/reservas"} />
                        </div>
                    </div>

                    {/* TABLA DE COBROS */}
                    <div className="shadow-lg mt-6">
                        <div className="bg-white shadow-lg rounded">
                            <div className="flex justify-between items-center px-4 py-3 border-b">
                                <span className="font-semibold text-gray-700">Información de los cobros</span>
                            </div>
                            <div className="bg-gray-100 p-6 rounded-b">
                                <p className="text-center text-gray-600 mb-4">Tabla con los pagos pendientes</p>

                                <div className="overflow-x-auto">
                                    <table className="w-full bg-white border rounded shadow">
                                        <thead className="bg-gray-200 text-gray-700">
                                            <tr>
                                                <th className="px-4 py-2 text-left">Concepto</th>
                                                <th className="px-4 py-2 text-left">ID Cobro</th>
                                                <th className="px-4 py-2 text-left">ID Residente</th>
                                                <th className="px-4 py-2 text-left">Monto</th>
                                                <th className="px-4 py-2 text-left">Fecha límite</th>
                                                <th className="px-4 py-2 text-left">Estado</th>
                                                <th className="px-4 py-2 text-center">Acción</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr className="border-t">
                                                <td className="px-4 py-2">Cuota de mantenimiento</td>
                                                <td className="px-4 py-2">123456</td>
                                                <td className="px-4 py-2">654321</td>
                                                <td className="px-4 py-2">$50</td>
                                                <td className="px-4 py-2">15/09/2025</td>
                                                <td className="px-4 py-2">
                                                    <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded">Pendiente</span>
                                                </td>
                                                <td className="px-4 py-2 text-center">
                                                    <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded shadow hover:bg-blue-700">
                                                        Pagar
                                                    </button>
                                                </td>
                                            </tr>
                                            <tr className="border-t">
                                                <td className="px-4 py-2">Agua</td>
                                                <td className="px-4 py-2">789012</td>
                                                <td className="px-4 py-2">210987</td>
                                                <td className="px-4 py-2">$30</td>
                                                <td className="px-4 py-2">20/09/2025</td>
                                                <td className="px-4 py-2">
                                                    <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded">Por vencer</span>
                                                </td>
                                                <td className="px-4 py-2 text-center">
                                                    <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded shadow hover:bg-blue-700">
                                                        Pagar
                                                    </button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ImgFondo>

            {/* FOOTER FUERA DEL IMG */}
            <Footer />
        </>
    );
}
