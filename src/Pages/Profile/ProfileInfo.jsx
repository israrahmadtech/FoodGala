import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../Context/AuthenticationContext";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";
import ProfileImage from "./ProfileImage";
import { Link } from "react-router-dom";

export default function ProfileInfo() {
    const { session } = useContext(AuthContext)
    const [loading, setLoading] = useState(false)

    // Local states
    const [form, setForm] = useState({ name: "", email: "", password: "" })
    const [isEditing, setIsEditing] = useState(false)
    const [userInfo, setUserInfo] = useState(null)

    useEffect(() => {
        if (isEditing) {
            setForm({
                ...form,
                name: userInfo?.name || "",
                password: userInfo?.password || ""
            });
        }
    }, [isEditing]);

    // Fetch user info
    async function fetchUserInfo() {
        try {
            const { data, error } = await supabase
                .from("profiles")
                .select()
                .eq("email", session.user.email)
                .single();

            if (error) throw error;

            setUserInfo(data);

        } catch (err) {
            toast.error(err.message || "Failed to fetch user info");
            console.error(err);
        }
    }

    useEffect(() => {
        if (!session?.user?.email) return;
        fetchUserInfo();
    }, [session]);

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    // Save Updated User Info
    async function handleSave() {
        if (!form?.name) {
            toast.error("Please fill your name!");
            return;
        }

        try {
            setLoading(true);

            // Update profile table
            const { error: profileError } = await supabase
                .from("profiles")
                .update({
                    name: form.name,
                })
                .eq("email", session.user.email);

            if (profileError) throw profileError;

            // Update password if changed
            if (form.password) {
                const { error: passwordError } = await supabase.auth.updateUser({
                    password: form.password
                });

                if (passwordError) throw passwordError;
            }

            toast.success("Profile updated successfully!");
            setIsEditing(false);

        } catch (err) {
            toast.error(err.message || "Update failed");
            console.error(err);

        } finally {
            setLoading(false);
        }
    }

    // REAL TIME
    useEffect(() => {
        if (!session?.user?.email) return;

        const channel = supabase
            .channel("profile-changes")
            .on(
                "postgres_changes",
                {
                    event: "*",
                    schema: "public",
                    table: "profiles",
                    filter: `email=eq.${session.user.email}`, // IMPORTANT!!
                },
                () => fetchUserInfo()
            )
            .subscribe();

        return () => supabase.removeChannel(channel);
    }, [session]);

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-semibold text-brown">Profile Info</h1>

            <div className="flex justify-between items-start lg:items-center flex-col-reverse lg:flex-row gap-10 bg-white/30 backdrop-blur-md p-6 rounded-2xl border border-white/30 shadow-md">
                <div className="flex flex-col gap-4">
                    {/* Name */}
                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-700">Name</label>
                        {isEditing ? (
                            <input
                                name="name"
                                type="text"
                                value={form.name || ""}
                                onChange={handleChange}
                                className="mt-1 p-2 border rounded-lg outline-none focus:border-green-500"
                            />
                        ) : (
                            <p className="mt-1 text-gray-800">{userInfo?.name}</p>
                        )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-700">Email</label>
                        <p className="mt-1 text-gray-800">{userInfo?.email}</p>
                    </div>

                    {/* Password */}
                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-gray-700">Password</label>
                        {isEditing ? (
                            <input
                                name="password"
                                type="password"
                                value={form.password || ""}
                                onChange={handleChange}
                                className="mt-1 p-2 border rounded-lg outline-none focus:border-green-500"
                            />
                        ) : (
                            <p className="text-gray-800 text-lg font-bold">********</p>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 mt-4">
                        {isEditing ? (
                            <>
                                <button
                                    onClick={handleSave}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                                >
                                    {loading ? "Saving..." : "Save"}
                                </button>
                                <button
                                    onClick={() => setIsEditing(false)}
                                    className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400 transition"
                                >
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="bg-yellow-500 text-brown px-4 py-2 rounded-lg hover:bg-yellow-600 transition"
                            >
                                Edit
                            </button>
                        )}
                    </div>
                </div>
                <ProfileImage
                    userInfo={userInfo}
                    fetchUserInfo={fetchUserInfo}
                />
            </div>
            <Link to='/admin'>
                <button className="w-fit flex items-center gap-2 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all">Bashboard</button>
            </Link>
        </div>
    );
}