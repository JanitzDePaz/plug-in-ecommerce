import { TextInput } from "src/components/inputs/TextInput";
import logo from "../../../assets/logos/largeLogo.svg";
import { Link, Navigate, useNavigate} from "react-router";
import { useAuth, useSignUp} from "@clerk/react";
import { useState } from "react";
import { getClerkError } from "~/utils/clerkErrors";

const usernameRegex = /^[a-zA-Z0-9_-]{4,15}$/;
const emailRegex = /(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))/;
const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-.,]).{8,}$/;

export default function Register() {
  const { signUp } = useSignUp();
  const { isSignedIn } = useAuth();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  if (isSignedIn) {
    return <Navigate to="/perfil" replace={true} />;
  }

  const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if( loading || !signUp) return;
    setError("");

    if (!username || !email || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }

    if (usernameRegex.test(username) === false) {
      setError("El nombre de usuario debe tener entre 4 y 15 caracteres y solo puede contener letras, números, guiones y guiones bajos.");
      return;
    }

    if (emailRegex.test(email) === false) {
      setError("El correo electrónico no es válido.");
      return;
    }

    if (passwordRegex.test(password) === false) {
      setError("La contraseña debe tener al menos 8 caracteres, una letra mayúscula, una letra minúscula, un número y un carácter especial.");
      return;
    }
    setLoading(true);
    try {
      const res: any = await signUp.create({
        username,
        emailAddress: email,
        password,
      });

      if (res?.error) {
        setError(getClerkError(res.error));
        return;
      }

      const checkSignUp : any = await signUp.finalize();
      if (checkSignUp?.error) {
        setError(getClerkError(checkSignUp.error.code));
        return;
      }
     else {
        navigate("/perfil", { replace: true });
      }
    } catch (err: any) {
      setError(getClerkError(err?.errors?.[0]?.code));
    }finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex-1 flex-center items-center">
      <section className="flex-center flex-col gap-5 w-120 bg-gray-200 p-10 rounded-lg">
        <img src={logo} alt="" />
        <form
          noValidate
          className="flex flex-col items-center gap-3 w-full"
          onSubmit={handleVerify}
        >
          <p className="text-red-500 h-8 text-xs">{error}</p>
          <div className="flex flex-col gap-5 w-full">
            <TextInput
              id="Usuario"
              placeholder="Usuario"
              required
              onChange={(e) => setUsername(e.target.value)}
            />
            <TextInput
              id="Correo"
              placeholder="Correo"
              type="email"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextInput
              id="Contraseña"
              placeholder="Contraseña"
              type="password"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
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

          <button disabled={loading} className="bg-black text-white w-fit py-2 lg:py-4 px-4 lg:px-8 text-lg lg:text-xl rounded-full hover:bg-[#0f2645] duration-300">
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        </form>
      </section>
    </div>
  );
}
