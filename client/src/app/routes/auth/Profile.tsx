import { useAuth, useClerk} from "@clerk/react";
import { Navigate } from "react-router-dom";
export default function Profile() {
    const { isSignedIn } = useAuth();
    const { signOut } = useClerk();
    
    if (!isSignedIn) {
        return <Navigate to="/inicio-sesion" replace />;
    }

    

  return (
    <div className="flex-1 flex-center items-center">
      <section className="flex-center flex-col gap-5 w-120 bg-gray-200 p-10 rounded-lg">
        <h1>Perfil de Usuario</h1>
        <p>Bienvenido a tu perfil. Aquí puedes ver y editar tu información personal.</p>
      </section>
      <button onClick={() => signOut({ redirectUrl: "/inicio-sesion" })}>Cerrar sesión</button>
    </div>
    
  );
}