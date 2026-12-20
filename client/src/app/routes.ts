import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/Home.tsx"),
    route("tienda", "routes/shop/Shop.tsx"),
    route("detallesDelProducto/:slug", "./routes/shop/ProductPage.tsx"),
    route("contacto", "routes/contact/Contact.tsx"),
    route("inicio-sesion", "routes/auth/Login.tsx"),
    route("registrarse", "routes/auth/Register.tsx"),
    route("perfil", "routes/auth/Profile.tsx"),
    route("nosotros", "routes/nosotros/Nosotros.tsx"),
    
] satisfies RouteConfig;
