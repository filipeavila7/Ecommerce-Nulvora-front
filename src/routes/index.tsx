import {
    createBrowserRouter,
    ScrollRestoration
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";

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
            }
        ]
    },
    {
        path: "*",
        element: <h1>Página não encontrada</h1>
    }
]);