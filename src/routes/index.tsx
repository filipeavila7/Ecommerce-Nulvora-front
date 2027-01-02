import {
    createBrowserRouter,
    ScrollRestoration
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import ProductDetailsPage from "../features/product/pages/ProductDetailsPage";
import CheckoutPage from "../features/checkout/pages/CheckoutPage";
import CheckoutSuccessPage from "../features/checkout/pages/CheckoutSuccessPage";
import CartPage from "../features/cart-itens/pages/CartPage";
import OrdersPage from "../features/order/pages/OrdersPage";
import OrderDetailsPage from "../features/order/pages/OrderDetailsPage";
import TrackingPage from "../features/shipment/pages/TrackingPage";
import AddressesPage from "../features/address/pages/AddressesPage";
import AddressFormPage from "../features/address/components/AddressForm";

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
        path: "/address",
        element: <AddressesPage />
    },
    {
        path: "/address/new",
        element: <AddressFormPage />
    },
    {
        path: "/address/:addressId",
        element: <AddressFormPage />
    },
    {
        path: "/register",
        element: <RegisterPage/>
    },
    {
        path: "/checkout",
        element: <CheckoutPage/>
    },
    {
        path: "/cart", 
        element: <CartPage/>
    },
    {
        path: "/orders/:orderId", 
        element: <OrderDetailsPage/>
    },
    {
        path: "/orders/:orderId/shipment", 
        element: <TrackingPage/>
    },
    {
        path: "/orders",
        element: <OrdersPage/>
    },
    {
        path: "/payment/success",
        element: <CheckoutSuccessPage/>
    },
    {
        path: "*",
        element: <h1>Página não encontrada</h1>
    }
]);