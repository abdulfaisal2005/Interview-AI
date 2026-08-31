import { useNavigate , Link } from "react-router";
import "../auth.form.scss";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";


const Register = () =>{

    const navigate = useNavigate();
    const {loading,handleRegister} = useAuth();
    const [username,setUsername] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleRegisterSubmit = async (event) => {
        event.preventDefault();
        await handleRegister({username,email,password});
        navigate("/");
    }

    return (
         <main className="auth-page">
        <div className="form-container">
            <h1>Register</h1>
            <form onSubmit={(event)=>{
                handleRegisterSubmit(event);
            }}>
                 <div className="input-group">
                    <label htmlFor="username">Username</label>
                    <input type="text" id="username" name="username" placeholder="Enter username" 
                    onChange={(event)=>{
                        setUsername(event.target.value);
                    }}
                    />
                </div>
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
                    Register
                </button>
            </form>
            <p>Already have an account? <Link to={"/login"}>Login</Link></p>
        </div>
      </main>
    )
}

export default Register;