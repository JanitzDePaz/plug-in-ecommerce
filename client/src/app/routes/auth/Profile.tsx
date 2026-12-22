import { useAuth, useClerk, useUser } from "@clerk/react";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Navigate } from "react-router-dom";
import { getClerkError } from "~/utils/clerkErrors";
import { emailRegex, passwordRegex, usernameRegex } from "~/utils/authValidation";

const input = "w-full rounded-lg border border-gray-300 bg-[#f3f3f4] px-4 py-2 text-sm text-[#0d0c22] focus:outline-none focus:ring-2 focus:ring-[#66a6d1]";
const button = "rounded-full bg-black px-5 py-2.5 text-sm text-white transition hover:bg-[#0f2645] disabled:opacity-60";
const secondaryButton = "rounded-full border border-gray-300 px-5 py-2.5 text-sm text-gray-700 transition hover:bg-gray-100";

export default function Profile() {
  const { isLoaded, isSignedIn } = useAuth();
  const { signOut } = useClerk();
  const { isLoaded: userLoaded, user } = useUser();
  const imageInput = useRef<HTMLInputElement>(null);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [verifyingEmail, setVerifyingEmail] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error?: boolean }>({ text: "" });

  useEffect(() => {
    setUsername(user?.username ?? "");
    setEmail(user?.primaryEmailAddress?.emailAddress ?? "");
  }, [user?.username, user?.primaryEmailAddress?.emailAddress]);

  if (!isLoaded || !userLoaded) {
    return (
      <p className="flex flex-1 items-center justify-center p-10 text-center">
        Cargando...
      </p>
    );
  }
  if (!isSignedIn || !user) return <Navigate to="/inicio-sesion" replace />;

  const save = async (action: () => Promise<unknown>, success: string) => {
    setSaving(true);
    try {
      await action();
      setFeedback({ text: success });
      return true;
    } catch (error) {
      setFeedback({ text: getClerkError(error), error: true });
      return false;
    } finally {
      setSaving(false);
    }
  };

  const saveUsername = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = username.trim();
    if (!usernameRegex.test(value)) {
      setFeedback({ text: "El usuario debe tener entre 4 y 15 caracteres.", error: true });
      return;
    }
    await save(() => user.update({ username: value }), "Usuario actualizado.");
  };

  const saveEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!emailRegex.test(value)) {
      setFeedback({ text: "Introduce un correo electrónico válido.", error: true });
      return;
    }
    if (value === user.primaryEmailAddress?.emailAddress) {
      setFeedback({ text: "El correo no ha cambiado." });
      return;
    }

    await save(async () => {
      const address = await user.createEmailAddress({ email: value });
      await address.prepareVerification({ strategy: "email_code" });
      setVerifyingEmail(true);
      setVerificationCode("");
    }, "Te hemos enviado un código para verificar el correo.");
  };

  const verifyEmail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const address = user.emailAddresses.find(
      (item) => item.emailAddress === email.trim(),
    );
    if (!address) {
      setFeedback({ text: "No se encontró el correo pendiente de verificación.", error: true });
      return;
    }

    const verified = await save(async () => {
      const result = await address.attemptVerification({ code: verificationCode });
      await user.update({ primaryEmailAddressId: result.id });
    }, "Correo electrónico actualizado.");
    if (verified) setVerifyingEmail(false);
  };

  const savePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!currentPassword) {
      setFeedback({ text: "Introduce tu contraseña actual.", error: true });
      return;
    }
    if (!passwordRegex.test(password)) {
      setFeedback({
        text: "Usa 8 caracteres como mínimo, con mayúscula, minúscula, número y símbolo.",
        error: true,
      });
      return;
    }
    if (password !== confirmation) {
      setFeedback({ text: "Las contraseñas no coinciden.", error: true });
      return;
    }
    if (!window.confirm("¿Estás seguro de que quieres cambiar tu contraseña?")) return;
    const updated = await save(
      () => user.updatePassword({
        currentPassword,
        newPassword: password,
        signOutOfOtherSessions: true,
      }),
      "Contraseña actualizada.",
    );
    if (updated) {
      setCurrentPassword("");
      setPassword("");
      setConfirmation("");
    }
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (file) {
      void save(() => user.setProfileImage({ file }), "Foto de perfil actualizada.")
        .finally(() => (input.value = ""));
    }
  };

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-10">
      <section className="w-full max-w-4xl rounded-lg bg-gray-100 p-6">
        <header className="mb-6 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold text-[#2d4b63]">Mi perfil</h1>
          <button
            type="button"
            className={button}
            onClick={() => void signOut({ redirectUrl: "/inicio-sesion" })}
          >
            Cerrar sesión
          </button>
        </header>

        <div className="mb-6 flex items-center gap-3">
          <img
            src={user.imageUrl}
            alt="Foto de perfil"
            className="h-14 w-14 rounded-full object-cover"
          />
          <input ref={imageInput} type="file" accept="image/png,image/jpeg,image/gif" className="hidden" onChange={handleImageChange} />
          <button type="button" className={secondaryButton} onClick={() => imageInput.current?.click()}>
            Cambiar foto
          </button>
          {user.hasImage && (
            <button type="button" className={secondaryButton} onClick={() => void save(() => user.setProfileImage({ file: null }), "Foto de perfil eliminada.")}>
              Quitar
            </button>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <form onSubmit={saveUsername} className="space-y-2">
            <label htmlFor="username" className="text-sm font-medium">Nombre de usuario</label>
            <input
              id="username"
              name="username"
              value={username}
              autoComplete="username"
              onChange={(e) => setUsername(e.target.value)}
              className={input}
              required
            />
            <button className={button} disabled={saving}>{saving ? "Guardando..." : "Guardar usuario"}</button>
          </form>

          {!verifyingEmail ? (
            <form onSubmit={saveEmail} className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium">Correo electrónico</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className={input}
                required
              />
              <button className={button} disabled={saving}>
                {saving ? "Guardando..." : "Guardar cambios"}
              </button>
            </form>
          ) : (
            <form onSubmit={verifyEmail} className="space-y-2">
              <label htmlFor="email-code" className="text-sm font-medium">
                Código enviado a {email}
              </label>
              <input
                id="email-code"
                value={verificationCode}
                onChange={(event) => setVerificationCode(event.target.value)}
                className={input}
                required
              />
              <div className="flex gap-3">
                <button className={button} disabled={saving}>
                  {saving ? "Verificando..." : "Verificar correo"}
                </button>
                <button
                  type="button"
                  className={secondaryButton}
                  onClick={() => setVerifyingEmail(false)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          )}
        </div>

        <form onSubmit={savePassword} className="mt-6 space-y-3 border-t border-gray-300 pt-5">
          <h2 className="text-lg font-semibold text-[#2d4b63]">Contraseña</h2>
          <input
            id="current-password"
            placeholder="Contraseña actual"
            type="password"
            value={currentPassword}
            autoComplete="current-password"
            className={input}
            required
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
          <input
            id="new-password"
            placeholder="Nueva contraseña"
            type="password"
            value={password}
            autoComplete="new-password"
            className={input}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <input
            id="confirm-password"
            placeholder="Confirmar contraseña"
            type="password"
            value={confirmation}
            autoComplete="new-password"
            className={input}
            required
            onChange={(e) => setConfirmation(e.target.value)}
          />
          <button className={button} disabled={saving}>
            {saving ? "Guardando..." : "Guardar contraseña"}
          </button>
        </form>

        {feedback.text && (
          <p role={feedback.error ? "alert" : "status"} className={`mt-4 text-sm ${feedback.error ? "text-red-600" : "text-green-700"}`}>{feedback.text}</p>
        )}
      </section>
    </main>
  );
}
