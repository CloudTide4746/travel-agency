import {type RouteConfig, route, layout} from "@react-router/dev/routes";

export default [
    route("login", "./routes/login.tsx"),
    layout("./routes/admin/adminLayout.tsx", [
        route("/", "./routes/DashBoard/dashboard.tsx"),
        route("allusers", "./routes/User/allusers.tsx"),
        route("AItrips", "./routes/AIForm/AItrips.tsx"),
        route("trips/:id", "./routes/DetailTrip.tsx"),
    ]),
] satisfies RouteConfig;
