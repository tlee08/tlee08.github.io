import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route(":theme", "routes/home.tsx", { id: "theme" }),
] satisfies RouteConfig;
