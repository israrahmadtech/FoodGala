import { Mail, Lock } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import { supabase } from "../../supabase-client";

function Login() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" })

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { email, password } = form;

        if (!email || !password) {
            toast.error('Please fill all fields!')
            return;
        }
        // Authenticate current user
        const { error } = await supabase.auth.signInWithPassword({ email, password })

        if (error) {
            toast.error(error.message)
            return
        }

        toast.success("Logged in successfully!");
        navigate('/')
    };

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <section className="min-h-screen flex items-center justify-center bg-white/10 backdrop-blur-lg border border-white/20 px-2">
            <Link className="absolute top-5 left-5" to="/">
                <button
                        className="bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
                    >Home</button>
            </Link>
            <div className="w-full max-w-md bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl shadow-xl p-8 mx-4">
                {/* Title */}
                <h2 className="text-2xl font-semibold text-center text-brown mb-6">
                    User Login
                </h2>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div>
                        <label className="block text-brown text-sm mb-2">Email</label>
                        <div className="flex items-center gap-2 bg-[#ffebdfad] border border-white/40 rounded-full px-4 py-2">
                            <Mail size={18} className="text-brown" />
                            <input
                                onChange={handleChange}
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                className="bg-transparent flex-1 outline-none text-brown placeholder:text-brown/60"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-brown text-sm mb-2">Password</label>
                        <div className="flex items-center gap-2 bg-[#ffebdfad] border border-white/40 rounded-full px-4 py-2">
                            <Lock size={18} className="text-brown" />
                            <input
                                onChange={handleChange}
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                className="bg-transparent flex-1 outline-none text-brown placeholder:text-brown/60"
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
                <p className="text-center text-sm text-brown mt-6">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-green font-medium hover:underline">
                        Register
                    </Link>
                </p>
            </div>
        </section>
    );
}

export default Login;
