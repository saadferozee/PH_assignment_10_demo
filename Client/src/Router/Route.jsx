import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root";
import Home from "../Pages/Home";
import AddServices from "../Pages/AddServices";
import Error404 from "../Pages/Error/Error404";


const router = createBrowserRouter([
    {
        path: '/', Component: Root,
        children: [
            { index: true, Component: Home },
            { path: '/add-services', Component: AddServices }
        ]
    },
    { path: '*', Component: Error404 }
])

export default router;