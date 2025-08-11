import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("layout/authLayout.tsx", [
        index("routes/home.tsx"),
        route("/login", "routes/login.tsx"),
    ])

] satisfies RouteConfig;
