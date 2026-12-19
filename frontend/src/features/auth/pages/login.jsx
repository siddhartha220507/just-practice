import React, {useState} from "react";
import {Link} from "react-router-dom";
import axios from "axios";
import "../styles/forms.scss"


const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        axios.post("http://localhost:3000/api/auth/login", {
            username,
            password
        },
        {withCredentials: true})
        .then((res) => {
            console.log(res.data);
        })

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