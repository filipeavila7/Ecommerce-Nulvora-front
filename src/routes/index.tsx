import {
    createBrowserRouter,
    ScrollRestoration
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProductDetailsPage from "../features/product/pages/ProductDetailsPage";

function RootLayout() {
    return (
        <>
        
            <ScrollRestoration />
            <MainLayout />
        </>
    );
}

export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
             {
                path: "product/:productId/details",
                element: <ProductDetailsPage />
            }
        ]
    },
    {
        path: "/login",
        element: <LoginPage />
    },
    {
        path: "/register",
        element: <RegisterPage/>
    },
    {
        path: "*",
        element: <h1>Página não encontrada</h1>
    }
]);