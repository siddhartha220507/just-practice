import React, {useState} from "react";
import {Link} from "react-router-dom";
import axios from "axios";
import "../styles/forms.scss"
import { useAuth } from "../hooks/useAuth";


const Register = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {handleRegister} = useAuth();

    function handleSubmit(e) {
        e.preventDefault();

        handleRegister(username, email, password);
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
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit">Register</button>
                </form>
                 <p>Already have an account? <Link className='toggleAuthForm' to="/login">Login</Link></p>
            </div>
        </main>
    )
}

export default Register;