import { useNavigate } from "react-router-dom";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";

function Settings() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        const {error} = await supabase.auth.signOut()

        if(error){
            toast.error(error.message)
            return
        }
        toast.success("Logged out successfully!!")
        navigate("/login");
    };

    return (
        <div className="flex flex-col items-start gap-6">
            <h1 className="text-2xl font-semibold text-brown">Settings</h1>

            <div className="bg-white/30 backdrop-blur-md p-6 rounded-2xl border border-white/30 shadow-md w-full max-w-sm">
                <button
                    onClick={handleLogout}
                    className="w-full bg-brown text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Settings;
