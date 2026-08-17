import { useNavigate,Link } from "react-router";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth.js";
import { useState } from "react";


const Login = () =>{
    const {loading,handlingLogin} = useAuth();
    const navigate = useNavigate();

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    // console.log("Re Rendering...");
    

    // const navigate = useNavigate();
    const handleLogin = async (event) => {
        event.preventDefault();
       await handlingLogin({email,password});
       navigate("/");
        
    }

    if(loading) {
        return (
            <main><h1>Loading....</h1></main>
        )
    }

    return (
      <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={(event)=>{
                handleLogin(event);
            }}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="Enter email address"
                    onChange={(event)=>{
                        setEmail(event.target.value);
                    }}
                    />
                </div>
                  <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Enter password" 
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