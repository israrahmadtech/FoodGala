import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../Context/AuthenticationContext";
import { useContext } from "react";
import spinner from "../assets/spinner.gif"

function RedirectIfAuthenticated() {
    const {session, loading} = useContext(AuthContext)

    if(loading) return <div className="w-full"><img className="w-15 h-15 mx-auto" src={spinner} alt="" /></div>
    return session ? <Navigate to='/'/> : <Outlet/>
}

export default RedirectIfAuthenticated