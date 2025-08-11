import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
    layout("layout/authLayout.tsx", [
        route("/login", "routes/login.tsx"),
        layout("layout/mainLayout.tsx", [
            index("routes/home.tsx"),
            route("/jobs", "routes/jobs.tsx")
        ])
    ])

] satisfies RouteConfig;
