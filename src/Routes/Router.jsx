import { createBrowserRouter } from "react-router";
import MainLayer from "../Layers/MainLayer";
import Home from "../Pages/Home";
import Products from "../Pages/Products";
import WishList from "../Pages/WishList";
import Error from "../Pages/Error";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: MainLayer,
        errorElement: <Error />,
        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch('./furnitureData.json')
            },
            {
                path: '/products',
                Component: Products
            },
            {
                path: '/wishlist',
                Component: WishList
            }
        ]
    }
])