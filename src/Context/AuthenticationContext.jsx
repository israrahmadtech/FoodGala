import { createContext, useEffect, useState } from "react"
import { supabase } from "../supabase-client"

export const AuthContext = createContext()

function AuthenticationProvider({children}) {
    const [session, setSession] = useState(null)
    const [loading, setLoading] = useState(true)

    // get session from supabase
    async function getSession() {
        const { data } = await supabase.auth.getSession()
        setSession(data.session)
        setLoading(false)
    }

    useEffect(() => {
        getSession()
    }, [])

    // Listner to implement Realtime
    useEffect(() => {
        const {data: listner} = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })

        return () => {listner.subscription.unsubscribe()}
    }, [])
    return (
        <AuthContext.Provider value={{session, loading}}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthenticationProvider