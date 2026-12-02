import "../styles/global.css"

import { Outlet } from "react-router-dom";
import NavBar from "./ui/NavBar";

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
                {/* Footer */}
            </footer>
        </>
    );
}
