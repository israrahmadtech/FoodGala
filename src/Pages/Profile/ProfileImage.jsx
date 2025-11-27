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
        const imageExtension = selectProfileImg.name.split(".").pop();
        const imagePath = selectProfileImg.size + "_" + Date.now() + "." + imageExtension
        const { error: uploadError } = await supabase.storage.from("profile-images").upload(imagePath, selectProfileImg)

        if (uploadError) {
            toast.error(uploadError.message);
            return;
        }

        const {data: publicImageUrl} = supabase.storage.from("profile-images").getPublicUrl(imagePath)

        if(!publicImageUrl || !publicImageUrl.publicUrl){
            toast.error("Public URL is not generated!")
            return
        }

        // Save publicUrl to profiles table
        const {error: dbError} = await supabase
                                        .from("profiles")
                                        .update({profile_img_url: publicImageUrl.publicUrl})
                                        .eq("email", session.user.email)

        if(dbError){
            toast.error(dbError.message)
            return
        }

        toast.success("Profile image updated!")
        fetchUserInfo();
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
