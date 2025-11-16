import { Navigate, Outlet } from "react-router-dom";

function RedirectIfAuthenticated() {
    const emailToken = localStorage.getItem('emailToken')
    console.log(emailToken);
    return emailToken ? <Navigate to='/'/> : <Outlet/>
}

export default RedirectIfAuthenticated