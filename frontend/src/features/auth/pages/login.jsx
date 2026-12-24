import React, {useState} from "react";
import {Link} from "react-router-dom";
import  axios  from "axios";
import "../styles/forms.scss"
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";


const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const {handleLogin, loading} = useAuth();
    const navigate = useNavigate();

    if (loading) {
        return <div>Loading...</div>;
    }

    function handleSubmit(e) {
        e.preventDefault();

        handleLogin(username, password);
        navigate("/")

    }

    return (
        <main>
            <div className="formContainer">
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit">Login</button>
                </form>
              <p>Dont have an account? <Link className='toggleAuthForm' to="/register">Register</Link></p>
            </div>
        </main>
    )
}

export default Login;