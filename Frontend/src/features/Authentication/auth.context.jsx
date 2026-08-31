import { useState } from "react";
import { createContext } from "react";
import { useContext } from "react";
import { useEffect } from "react";
import { getMe,refreshToken } from "./services/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({children}) =>{
       const [user,setUser] = useState(null);
    const[accessToken,setAccessToken] = useState(null);
    const [loading,setLoading] = useState(true);
useEffect(() => {  
    const init = async () => {
        try {
            // console.log("1. Calling refresh");

            const response = await refreshToken();
           const token = response?.accessToken;

            if (!token) {
                setUser(null);
                return;
            }
            // console.log("2. Refresh response:", response);

            // const token = response.accessToken;

            // console.log("3. Token:", token);

            setAccessToken(token);

            const result = await getMe({ accessToken: token });

            // console.log("4. getMe result:", result);

            setUser(result.user);

        } catch (err) {
                      if (err.response?.status === 401) {
                // Normal case: user has no valid refresh token
                setUser(null);
                return;
            }

            // Actual unexpected error
            console.error("Auth initialization failed:", err);
            setUser(null);
        } finally {
            // console.log("6. Finished");
            setLoading(false);
        }
    };

    init();
}, []);
    


    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading,accessToken,setAccessToken}}>
            {children}
        </AuthContext.Provider>
    )

}