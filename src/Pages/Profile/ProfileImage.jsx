import { Pencil } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../Context/AuthenticationContext";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";

export default function ProfileImage({ userInfo, fetchUserInfo }) {
    const { session } = useContext(AuthContext)
    const [selectProfileImg, setSelectProfileImg] = useState(null)

    useEffect(() => {
        if (selectProfileImg) {
            profileImageUpload()
        }
    }, [selectProfileImg])

    async function profileImageUpload() {
        try {
            if (!selectProfileImg) throw new Error("No image selected");

            const imageExtension = selectProfileImg.name.split(".").pop();
            const imagePath = `${selectProfileImg.size}_${Date.now()}.${imageExtension}`;

            // Upload image
            const { error: uploadError } = await supabase
                .storage
                .from("profile-images")
                .upload(imagePath, selectProfileImg);

            if (uploadError) throw uploadError;

            // Get public URL
            const { data: publicImageUrl } = supabase
                .storage
                .from("profile-images")
                .getPublicUrl(imagePath);

            if (!publicImageUrl?.publicUrl) {
                throw new Error("Public URL is not generated!");
            }

            // Update profiles table
            const { error: dbError } = await supabase
                .from("profiles")
                .update({ profile_img_url: publicImageUrl.publicUrl })
                .eq("email", session.user.email);

            if (dbError) throw dbError;

            toast.success("Profile image updated!");

            // Refresh user info
            fetchUserInfo();

        } catch (err) {
            toast.error(err.message || "Failed to update profile image");
            console.error(err);
        }
    }

    return (
        <div className="relative w-48 h-48 rounded-full bg-green flex justify-center items-center mx-auto lg:mx-0">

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
                className="cursor-pointer absolute bottom-2 right-2 bg-white p-2 rounded-full"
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
