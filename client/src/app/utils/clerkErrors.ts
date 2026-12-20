const CLERK_ERRORS: Record<string, string> = {
  form_identifier_exists: "Este usuario o correo electrónico ya está registrado.",
  form_identifier_not_found: "No existe ninguna cuenta con ese usuario o correo.",
  form_password_incorrect: "La contraseña introducida es incorrecta.",
  form_password_pwned: "Esta contraseña no es segura porque aparece en filtraciones públicas. Elige otra.",
  session_exists: "Ya tienes una sesión activa.",
  too_many_requests: "Demasiados intentos seguidos. Espera un momento e inténtalo de nuevo.",
};

export function getClerkError(error: any): string {
  const code =
    typeof error === "string"
      ? error
      : (error?.errors?.[0]?.code ??
        error?.error?.errors?.[0]?.code ??
        error?.code);

  if (code && CLERK_ERRORS[code]) {
    return CLERK_ERRORS[code];
  }
  return "Ocurrió un error inesperado. Por favor, inténtalo de nuevo.";
}
