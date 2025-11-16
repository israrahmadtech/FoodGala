import { useState } from "react";
import { Lock, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
    const navigate = useNavigate()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/admin/dashboard')
    };

    return (
        <section className="flex items-center justify-center">
            <div className="w-full max-w-md bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl shadow-xl p-8 mx-4">
                {/* Logo or Title */}
                <h2 className="text-2xl font-semibold text-center text-brown mb-6">
                    Admin Login
                </h2>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-brown text-sm mb-2">Email</label>
                        <div className="flex items-center gap-2 bg-[#ffebdfad] border border-white/40 rounded-full px-4 py-2">
                            <Mail size={18} className="text-brown/70" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="bg-transparent flex-1 outline-none text-brown placeholder:text-brown/60"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-brown text-sm mb-2">Password</label>
                        <div className="flex items-center gap-2 bg-[#ffebdfad] border border-white/40 rounded-full px-4 py-2">
                            <Lock size={18} className="text-brown/70" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="bg-transparent flex-1 outline-none text-brown placeholder:text-brown/60"
                                // required
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-green text-white py-2.5 rounded-full font-medium hover:opacity-90 transition-all"
                    >
                        Login
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-sm text-brown/70 mt-6">
                    © {new Date().getFullYear()} Shark Nutrition Admin
                </p>
            </div>
        </section>
    );
}

export default AdminLogin;
