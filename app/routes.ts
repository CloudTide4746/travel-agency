import {type RouteConfig, route, layout} from "@react-router/dev/routes";

export default [
    layout("./routes/admin/adminLayout.tsx", [
        route("dashboard", "./routes/DashBoard/dashboard.tsx"),
        route("allusers", "./routes/User/allusers.tsx"),
        route("AItrips", "./routes/AIForm/AItrips.tsx"),
        route("trips/:id", "./routes/DetailTrip.tsx"),
    ]),
] satisfies RouteConfig;
