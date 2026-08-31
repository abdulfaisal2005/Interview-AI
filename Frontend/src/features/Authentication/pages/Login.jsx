import { useNavigate,Link } from "react-router";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth.js";
import { useState } from "react";


const Login = () =>{
    const {user,loading,handlingLogin} = useAuth();
    const navigate = useNavigate();

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [errorState,setErrorState] = useState("");
    // console.log("Re Rendering...");
    

    // const navigate = useNavigate();
    const handleLogin = async (event) => {
        event.preventDefault();
       const success = await handlingLogin({email,password});
         if(success) {
             navigate("/");
            } else {
           setErrorState("Invalid Credentials! Enter Correct Email and Password");
       }
    }

    if(loading) {
        return (
            <main className="auth-page"><h1>Loading....</h1></main>
        )
    }

    return (
    <main className="auth-page">
        <div className="form-container">
            <h1>Login</h1>
                {errorState && (
                    <p className="error-message">
                        {errorState}
                    </p>
                )}
            <form onSubmit={(event)=>{
                handleLogin(event);
            }}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="Enter email address" required
                    onChange={(event)=>{
                        setEmail(event.target.value);
                    }}
                    />
                </div>
                  <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Enter password" required
                    onChange={(event)=>{
                        setPassword(event.target.value);
                    }}
                    />
                </div>
                <button className="button primary-button">
                    Login
                </button>
            </form>
            <p>Don't have an account? <Link to={"/register"}>Register</Link></p>
        </div>
      </main>
    )
}

export default Login;