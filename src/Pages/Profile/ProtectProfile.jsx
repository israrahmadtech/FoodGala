import { useContext } from "react";
import toast from "react-hot-toast";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../../Context/AuthenticationContext";
import spinner from "../../assets/spinner.gif"

function ProtectProfile() {
    const {session, loading} = useContext(AuthContext)
    
    if(loading) return <div className="w-full"><img className="w-15 h-15 mx-auto" src={spinner} alt="" /></div>
    if(!session) toast.error('Please login first!')
    return session ? <Outlet/> : <Navigate to='/login'/>
}

export default ProtectProfile