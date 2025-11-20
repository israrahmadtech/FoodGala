import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Menu } from "lucide-react";

export default function Profile() {
    const [open, setOpen] = useState(false);

    return (
        <section
            id="admin-pannel"
            className="min-h-screen p-4 grid gap-4 grid-cols-1 md:grid-cols-[260px_1fr] bg-white/10 backdrop-blur-lg bg-black border border-white/20 shadow-lg"
        >
            {/* Sidebar */}
            <Sidebar open={open} setOpen={setOpen} />

            {/* Main Content */}
            <div className="relative">
                {/* Hamburger for small devices */}
                <button
                    className="md:hidden mb-4 p-2 rounded-lg shadow hover:bg-white/40 backdrop-blur-md border border-white/30"
                    onClick={() => setOpen(!open)}
                >
                    <Menu className="w-5 h-5 text-gray-800" />
                </button>

                {/* Inner glass content */}
                <div className="rounded-2xl text-brown p-4 md:p-6 min-h-[calc(100vh-2rem)] overflow-y-auto bg-white/30 backdrop-blur-md border border-white/30 shadow-md">
                    <Outlet />
                </div>
            </div>
        </section>
    );
}
