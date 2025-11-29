import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, Heart, Settings, User, X } from "lucide-react";

export default function Sidebar({ open, setOpen }) {
    const location = useLocation();

    const links = [
        { path: "/profile", label: "Profile Info", icon: <User /> },
        { path: "/profile/wishlist", label: "Wishlist", icon: <Heart /> },
        { path: "/profile/settings", label: "Settings", icon: <Settings /> },
    ];

    return (
        <>
            {/* Overlay for mobile */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 md:hidden"
                    onClick={() => setOpen(false)}
                ></div>
            )}

            {/* Sidebar */}
            <aside
                className={`absolute md:static z-40 top-0 left-0 h-full md:h-auto w-64 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0
        bg-[#c28057] md:bg-white/30 backdrop-blur-lg border border-white/30 shadow-2xl
        rounded-none md:rounded-2xl`}
            >
                <div className="flex items-center gap-10 p-4 border-b">
                    <Link to="/">
                        <button className="text-green flex items-center">
                            <ArrowLeft size={20} />
                            Home
                        </button>
                    </Link>
                    <h2 className="text-lg font-semibold tracking-wide text-brown">
                        Profile
                    </h2>
                    <button className="md:hidden" onClick={() => setOpen(false)}>
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex flex-col gap-1 p-4">
                    {links.map(({ path, label, icon }) => {
                        const isActive = location.pathname === path;
                        return (
                            <Link
                                key={path}
                                to={path}
                                className={`flex items-center text-brown gap-3 px-4 py-2 rounded-lg transition-colors
                ${isActive
                                        ? "bg-green-600 text-white"
                                        : "hover:bg-gray-100 hover:text-black"
                                    }`}
                                onClick={() => setOpen(false)}
                            >
                                {icon}
                                <span className="font-medium">{label}</span>
                            </Link>
                        );
                    })}
                </nav>
            </aside>
        </>
    );
}