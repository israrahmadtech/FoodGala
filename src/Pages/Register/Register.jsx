import { Mail, Lock, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useState } from "react";
import { supabase } from "../../supabase-client";

function Register() {
    const navigate = useNavigate()
    const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" })

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { name, email, password, confirmPassword } = form;

        if (!name || !email || !password || !confirmPassword) {
            toast.error('Please fill all fields!')
            return;
        }
        if (password !== confirmPassword) {
            toast.error('Password is not same as confirm password!')
            return;
        }

        // Register user
        const { error: authError } = await supabase.auth.signUp({ email, password })
        if (authError) {
            toast.error(authError.message)
            return
        }

        // save user to profile
        const { error: dbError } = await supabase.from("profiles").insert({ name, email })

        if (dbError) {
            if (dbError.code === "23505") {
                toast.error("Already available, Please login");
                navigate("/login")
            } else {
                toast.error(dbError.message);
            }
            return
        }

        toast.success("Account created successfully!")
        toast.success("Verification email is sent to you!", { duration: 3000 })
        navigate('/login')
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
                    Create Account
                </h2>

                {/* Register Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Full Name */}
                    <div>
                        <label className="block text-brown text-sm mb-2">Full Name</label>
                        <div className="flex items-center gap-2 bg-[#ffebdfad] border border-white/40 rounded-full px-4 py-2">
                            <User size={18} className="text-brown" />
                            <input
                                onChange={handleChange}
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                className="bg-transparent flex-1 outline-none text-brown placeholder:text-brown/60"
                            />
                        </div>
                    </div>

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
                                placeholder="Create password"
                                className="bg-transparent flex-1 outline-none text-brown placeholder:text-brown/60"
                            />
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label className="block text-brown text-sm mb-2">Confirm Password</label>
                        <div className="flex items-center gap-2 bg-[#ffebdfad] border border-white/40 rounded-full px-4 py-2">
                            <Lock size={18} className="text-brown" />
                            <input
                                onChange={handleChange}
                                type="password"
                                name="confirmPassword"
                                placeholder="Re-enter password"
                                className="bg-transparent flex-1 outline-none text-brown placeholder:text-brown/60"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full bg-green text-white py-2.5 rounded-full font-medium hover:opacity-90 transition-all"
                    >
                        Register
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-sm text-brown mt-6">
                    Already have an account?{" "}
                    <Link to="/login" className="text-green font-medium hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </section>
    );
}

export default Register;
