import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/Home.tsx"),
    route("tienda", "routes/shop/Shop.tsx"),
    route("detallesDelProducto/:slug", "./routes/shop/ProductPage.tsx"),
    route("contacto", "routes/contact/Contact.tsx"),
    route("inicio-sesion", "routes/auth/InicioSesion.tsx"),
    route("registrarse", "routes/auth/Registrarse.tsx"),
    route("nosotros", "routes/nosotros/Nosotros.tsx"),
    
] satisfies RouteConfig;
