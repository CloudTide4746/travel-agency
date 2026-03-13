import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

export default [
  layout("./routes/admin/adminLayout.tsx", [
    route("dashboard", "./routes/admin/dashboard.tsx"),
    route("allusers", "./routes/admin/allusers.tsx"),
    route("alltrips", "./routes/admin/alltrips.tsx"),
  ]),
] satisfies RouteConfig;