import { useState } from "react";
import { createContext } from "react";
import { useContext } from "react";
import { useEffect } from "react";
import { getMe,refreshToken } from "./services/auth.api";

export const AuthContext = createContext();

export const AuthProvider = ({children}) =>{
      console.log("Re rendering...");
useEffect(() => {  
    const init = async () => {
        try {
            // console.log("1. Calling refresh");

            const response = await refreshToken();

            // console.log("2. Refresh response:", response);

            const token = response.accessToken;

            // console.log("3. Token:", token);

            setAccessToken(token);

            const result = await getMe({ accessToken: token });

            // console.log("4. getMe result:", result);

            setUser(result.user);

        } catch (err) {
            // console.log("5. Error:", err);
            setUser(null);
        } finally {
            // console.log("6. Finished");
            setLoading(false);
        }
    };

    init();
}, []);
    
    const [user,setUser] = useState(null);
    const[accessToken,setAccessToken] = useState(null);
    const [loading,setLoading] = useState(true);

    return (
        <AuthContext.Provider value={{user,setUser,loading,setLoading,accessToken,setAccessToken}}>
            {children}
        </AuthContext.Provider>
    )

}