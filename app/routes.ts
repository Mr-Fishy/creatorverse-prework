import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("pages/home.tsx"),

    route("new", "pages/add-creator.tsx"),

    route("creators/:id", "pages/view-creator.tsx"),

    route("creators/:id/edit", "pages/edit-creator.tsx"),
] satisfies RouteConfig;
