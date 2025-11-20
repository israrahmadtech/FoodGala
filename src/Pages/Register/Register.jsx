import { Mail, Lock, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getAllUsers, getUser, saveAllUsers } from "../../utils/utils";
import toast from "react-hot-toast";

function Register() {
    const navigate = useNavigate()
    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, email, password, confirmPassword } = e.target;

        if (!name.value || !email.value || !password.value || !confirmPassword.value) {
            toast.error('Please fill all fields!')
            return;
        }
        if (password.value !== confirmPassword.value) {
            toast.error('Password do not match!')
            return;
        }
        const allUsers = getAllUsers()        
        
        const isUserExists = getUser(email?.value)
        
        if(!isUserExists){
            const user = {name: name.value, email: email.value, password: password.value}
            allUsers?.unshift(user)
            saveAllUsers(allUsers)
            toast.success('Accound created successfully!')
            navigate('/login')
        }
        else{
            toast.error('User is already available. Please Login')
        }
        
    };

    return (
        <section className="min-h-screen flex items-center justify-center bg-white/10 backdrop-blur-lg border border-white/20">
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
