import { TextInput } from "src/components/inputs/TextInput";
import logo from "../../../assets/logos/largeLogo.svg";
import { Link } from "react-router";

export default function Registrate() {
  return (
    <div className="flex-1 flex-center items-center">
        <section className="flex-center flex-col gap-5 w-120 bg-gray-200 p-10 rounded-lg">
            <img src={logo} alt="" />
            <form className="flex-center flex-col items-center gap-8 w-full">
                <div className="flex flex-col gap-5 w-full">
                    <TextInput id="Usuario" placeholder="Usuario" required />
                    <TextInput id="Correo" placeholder="Correo" type="email" required />
                    <TextInput id="Contraseña" placeholder="Contraseña" type="password" required />
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center">
                            <span className="ml-2 text-sm">Ya tienes cuenta?</span>
                            <Link to="/inicio-sesion">
                                <span className="ml-2 text-blue-600 underline text-sm">
                                    Inicia sesión
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>

                <button className="bg-black text-white w-fit py-2 lg:py-4 px-4 lg:px-8 text-lg lg:text-xl rounded-full hover:bg-[#0f2645] duration-300">
                    Registrarse
                </button>
            </form>
        </section>
    </div>
  );
}