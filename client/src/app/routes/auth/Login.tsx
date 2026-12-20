import { TextInput } from "src/components/inputs/TextInput";
import logo from "../../../assets/logos/largeLogo.svg";
import { Link, Navigate, useNavigate } from "react-router";
import { useAuth, useSignIn } from "@clerk/react";
import { useState } from "react";
import { getClerkError } from "~/utils/clerkErrors";

const usernameRegex = /^[a-zA-Z0-9_-]{4,15}$/;
const emailRegex = /(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))/;
const passwordRegex = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-.,]).{8,}$/;

export default function Login() {
  const { signIn } = useSignIn();
  const { isSignedIn } = useAuth();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (isSignedIn) {
    return <Navigate to="/perfil" replace={true} />;
  }

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading || !signIn) return;
    setError("");

    if (!identifier || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }

    if (!usernameRegex.test(identifier) && !emailRegex.test(identifier)) {
      setError("Introduce un nombre de usuario o correo electrónico válido.");
      return;
    }

    if (!passwordRegex.test(password)) {
      setError(
        "La contraseña debe tener al menos 8 caracteres, una letra mayúscula, una letra minúscula, un número y un carácter especial.",
      );
      return;
    }

    setLoading(true);
    try {
      const passwordResult = await signIn.password({
        identifier,
        password,
      });

      if (passwordResult.error) {
        setError(getClerkError(passwordResult.error.code));
        return;
      }

      if (signIn.status === "complete") {
        const finalizeResult = await signIn.finalize();
        if (finalizeResult.error) {
          setError(getClerkError(finalizeResult.error.code));
          return;
        }
        navigate("/perfil", { replace: true });
      } else {
        setError(
          "Tu cuenta requiere un paso adicional de verificación que no está disponible en este formulario.",
        );
      }
    } catch (err: any) {
      setError(getClerkError(err?.errors?.[0]?.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex-center items-center">
      <section className="flex-center flex-col gap-5 w-120 bg-gray-200 p-10 rounded-lg">
        <img src={logo} alt="" />
        <form
          noValidate
          className="flex-center flex-col items-center gap-8 w-full"
          onSubmit={handleLogin}
        >
          <p className="text-red-500 h-8 text-xs">{error}</p>
          <div className="flex flex-col gap-5 w-full">
            <TextInput
              id="Usuario"
              placeholder="Usuario o correo electrónico"
              required
              onChange={(e) => setIdentifier(e.target.value)}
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
                <span className="ml-2 text-sm">¿No tienes cuenta?</span>
                <Link to="/registrarse">
                  <span className="ml-2 text-blue-600 underline text-sm">
                    Regístrate
                  </span>
                </Link>
              </div>
              <Link to="/cambiar-contraseña" className="w-fit">
                <span className="ml-2 text-blue-600 underline text-sm">
                  ¿Olvidaste la contraseña?
                </span>
              </Link>
            </div>
          </div>

          <button
            disabled={loading}
            className="bg-black text-white w-fit py-2 lg:py-4 px-4 lg:px-8 text-lg lg:text-xl rounded-full hover:bg-[#0f2645] duration-300"
          >
            {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </button>
        </form>
      </section>
    </div>
  );
}
