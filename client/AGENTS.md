# AGENTS.md

Guía de contexto, arquitectura y convenciones del proyecto para agentes y asistentes de IA.

---

## 1. Stack Tecnológico

- **Framework:** React 19 + React Router v7 (modo framework / SSR con `app/root.tsx`, `Layout` + `App`).
- **Bundler:** Vite (`VITE_*` para variables de entorno).
- **Estilos:** Tailwind CSS.
- **Autenticación:** `@clerk/react` (sin `@clerk/react-router` ni `@clerk/localizations`).
- **3D / Gráficos:** `@react-three/fiber` + `@react-three/drei`.
- **Estado global:** `zustand`.

---

## 2. Arquitectura de React Router v7 y Clerk (`app/root.tsx`)

- **Separación estricta entre `Layout` y `App`:**
  - `Layout({ children })` renderiza exclusivamente el documento HTML (`<html>`, `<head>`, `<Meta />`, `<Links />`, `<body>`, `{children}`, `<ScrollRestoration />`, `<Scripts />`).
  - **NUNCA** colocar `<ClerkProvider>` ni hooks de React/Router (`useLocation`, `useSignUp`, `useSignIn`, etc.) dentro de `Layout`, ya que `Layout` se ejecuta en SSR y en el `ErrorBoundary` (`RemixErrorBoundary`), provocando errores de hidratación (`dispatcher is null` / `Invalid hook call`) o conflictos con `<Scripts />`.
  - `<ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>` envuelve únicamente el árbol de `App()` (`<Header />`, `<main><Outlet /></main>`, `<Footer />`).

---

## 3. Autenticación y Manejo de Errores (100 % Personalizado)

- **Formularios propios:** Toda la interfaz de registro (`/registro`) e inicio de sesión (`/inicio-sesion`) está construida a medida. **No usar** componentes prefabricados de Clerk (`<SignIn />`, `<SignUp />`) ni el paquete `@clerk/localizations`.
- **Validación en cliente:** Los formatos de correo, longitudes y requisitos de contraseña/usuario se validan con expresiones regulares (Regex) antes de llamar a la API de Clerk.
- **Traductor centralizado de errores (`src/utils/clerkErrors.ts`):**
  - Todo error devuelto por Clerk debe pasar por la función global `getClerkError(code?: string): string`.
  - Solo se mapean los códigos de servidor que no pueden prevenirse con Regex en cliente (`form_identifier_exists`, `form_identifier_not_found`, `form_password_incorrect`, `form_password_pwned`, `session_exists`, `too_many_requests`), devolviendo un mensaje genérico en español para cualquier otro caso.
  - **Extracción del código según origen:**
    - En respuestas resueltas (`signUp.create`, `signUp.finalize`, `signIn.create`, etc.): leer `res?.error?.code`.
    - En bloques `catch`: leer `err?.errors?.[0]?.code` (plural y array, nunca `err.error.code`).

---

## 4. Convenciones de Código y Estilo

- **Idioma:** Todo el contenido visible para el usuario (textos, etiquetas, validaciones, mensajes de error) debe estar en **español**.
- **Simplicidad:** Evitar abstracciones innecesarias, librerías redundantes o código muerto. Priorizar funciones puras y directas en `src/utils/`.
- **TypeScript:** Tipar de forma segura los posibles `undefined` en respuestas de error (`code?: string`) y usar encadenamiento opcional (`?.`) al acceder a propiedades de errores de red o de SDK.