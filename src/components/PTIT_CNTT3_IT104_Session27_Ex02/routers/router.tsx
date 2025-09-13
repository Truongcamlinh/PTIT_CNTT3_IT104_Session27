import { createBrowserRouter } from "react-router-dom";
import ProductList from "../pages/ProductList";
import ProductDetail from "../pages/ProductDetail";

export const routes = createBrowserRouter([
    {
        path: '/products',
        element: <ProductList />
    },
    { path: '/products/:id', element: <ProductDetail /> }
])