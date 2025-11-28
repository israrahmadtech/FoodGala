import { Pencil } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthenticationContext";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";

export default function UserImage({ userInfo, fetchProfiles }) {
    const { session } = useContext(AuthContext);

    const [selectProfileImg, setSelectProfileImg] = useState(null);
    const [uploading, setUploading] = useState(false); // optional, for UI spinners

    useEffect(() => {
        if (selectProfileImg) {
            profileImageUpload();
        }
    }, [selectProfileImg]);

    async function profileImageUpload() {
        try {
            if (!session?.user?.email) throw new Error("User session not found");
            if (!selectProfileImg) throw new Error("No image selected");

            setUploading(true);

            const imageExtension = selectProfileImg.name.split(".").pop();
            const imagePath = `${selectProfileImg.size}_${Date.now()}.${imageExtension}`;

            // Upload
            const { error: uploadError } = await supabase
                .storage
                .from("profile-images")
                .upload(imagePath, selectProfileImg);

            if (uploadError) throw new Error("Image upload failed");

            // Get public URL
            const { data: publicImageUrl } = supabase
                .storage
                .from("profile-images")
                .getPublicUrl(imagePath);

            if (!publicImageUrl?.publicUrl) throw new Error("Public URL was not generated");

            // Save publicUrl to profiles table
            const { error: dbError } = await supabase
                .from("profiles")
                .update({ profile_img_url: publicImageUrl.publicUrl })
                .eq("email", session.user.email);

            if (dbError) throw new Error("Failed to save profile image");

            toast.success("Profile image updated!");
            // refresh list / profile
            if (typeof fetchProfiles === "function") await fetchProfiles();
        } catch (err) {
            toast.error(err?.message || "Something went wrong while uploading the image");
        } finally {
            // cleanup & UI
            setUploading(false);
            setSelectProfileImg(null);
        }
    }


    return (
        <div className="relative w-25 h-25 rounded-full bg-green flex justify-center items-center">

            {!userInfo?.profile_img_url ? (
                <h3 className="text-8xl text-white font-bold">
                    {userInfo?.name?.[0]}
                </h3>
            ) :
                <img
                    className="absolute w-full h-full rounded-full object-cover"
                    src={userInfo?.profile_img_url || null}
                    alt=""
                />
            }

            <label
                htmlFor="profileImage"
                className="cursor-pointer absolute bottom-0 right-0 bg-white p-2 rounded-full"
            >
                <Pencil size={20} className="text-gray-700" />
            </label>

            <input
                id="profileImage"
                type="file"
                accept="image/*"
                onChange={(e) => setSelectProfileImg(e.target.files[0])}
                className="hidden"
            />
        </div>
    );
}