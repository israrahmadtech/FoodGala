import toast from "react-hot-toast";
import { Navigate, Outlet } from "react-router-dom";

function ProtectProfile() {
    const emailToken = localStorage.getItem("emailToken");
    if(!emailToken) toast.error('Please login first!')
    return emailToken ? <Outlet/> : <Navigate to='/'/>
}

export default ProtectProfile