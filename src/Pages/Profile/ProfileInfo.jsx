import { useState, useEffect } from "react";

export default function ProfileInfo() {

    //  Load Current User Data
    const emailToken = localStorage.getItem("emailToken");
    
    const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];

    const [loggedUser, setLoggedUser] = useState(null);
    useEffect(() => {
        const user = allUsers.find(u => u.email === emailToken);
        setLoggedUser(user);
    }, []);

    //  Local states
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isEditing, setIsEditing] = useState(false);

    //  Load data when component mounts
    useEffect(() => {
        if (loggedUser) {
            setName(loggedUser?.name);
            setEmail(loggedUser?.email);
            setPassword(loggedUser?.password);
        }
    }, [loggedUser]);

    //  Save Updated Data
    const handleSave = () => {
        const updatedUser = {
            name,
            email,
            password
        };

        // Update allUsers array
        const updatedUsers = allUsers.map(u =>
            u.email === emailToken ? updatedUser : u
        );

        localStorage.setItem("allUsers", JSON.stringify(updatedUsers));

        // Also update the currentUser token if email changed
        if (email !== emailToken) {
            localStorage.setItem("emailToken", email);
        }

        setIsEditing(false);
        console.log("Updated user saved!", updatedUser);
    };

    return (
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-semibold text-brown">Profile Info</h1>

            <div className="flex flex-col gap-4 bg-white/30 backdrop-blur-md p-6 rounded-2xl border border-white/30 shadow-md">

                {/* Name */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700">Name</label>
                    {isEditing ? (
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="mt-1 p-2 border rounded-lg outline-none focus:border-green-500"
                        />
                    ) : (
                        <p className="mt-1 text-gray-800">{name}</p>
                    )}
                </div>

                {/* Email */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700">Email</label>
                    {isEditing ? (
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 p-2 border rounded-lg outline-none focus:border-green-500"
                        />
                    ) : (
                        <p className="mt-1 text-gray-800">{email}</p>
                    )}
                </div>

                {/* Password */}
                <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700">Password</label>
                    {isEditing ? (
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 p-2 border rounded-lg outline-none focus:border-green-500"
                        />
                    ) : (
                        <p className="mt-1 text-gray-800">{password}</p>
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
                                Save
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
        </div>
    );
}
