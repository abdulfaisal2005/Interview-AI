import { useContext } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, register, getMe, logout } from "../services/auth.api.js";
// import { set } from "mongoose";



export const useAuth = () => {
    const {user, setUser, loading, setLoading,accessToken,setAccessToken} = useContext(AuthContext);

    const handlingLogin = async ({email, password}) => {
        setLoading(true);
        try {
            const data = await login({email,password});
            setUser(data.user)
            setAccessToken(data.accessToken);
            return true;
        } catch(err) {

        if (err.response?.status === 401) {
            return false;
        }

        throw err;
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({username,email,password}) => {
        setLoading(true);
        try {
            const data = await register({username,email,password});
            setUser(data.user);
            setAccessToken(data.accessToken);
        } catch(err) {

        } finally {
            setLoading(false);
        }
    }

    const handleLogout = async () => {
        setLoading(true);
        try {
            const data = await logout();
            setUser(null);
        } catch(err) {

        } finally {
            setLoading(false);
        }
    }

    return {user,loading,handlingLogin,handleRegister,handleLogout,accessToken};
}