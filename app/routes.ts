import {type RouteConfig, route, layout} from "@react-router/dev/routes";

export default [
    route("login", "./routes/login.tsx"),
    layout("./routes/admin/adminLayout.tsx", [
        route("/", "./routes/DashBoard/dashboard.tsx"),
        route("customers", "./routes/Customer/customers.tsx"),
        route("AItrips", "./routes/AIForm/AItrips.tsx"),
        route("trips/:id", "./routes/DetailTrip.tsx"),
        route("payment", "./routes/Payment/PaymentLayout.tsx"),
        route("order/:id", "./routes/Payment/OrderLayout.tsx"),
    ]),
] satisfies RouteConfig;
