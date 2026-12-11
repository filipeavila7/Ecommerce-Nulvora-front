import "../styles/global.css"

import { Outlet } from "react-router-dom";
import NavBar from "./ui/NavBar";
import Footer from "./ui/Footer";

export default function MainLayout() {
    return (
        <>
            <header className="main-header">
                <NavBar/>
            </header>

            <main className="main">
                <Outlet />
            </main>

            <footer className="main-footer">
                  <Footer/>
            </footer>
        </>
    );
}
