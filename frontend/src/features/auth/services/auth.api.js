import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials: true
})

async function registerUser(username, email, password) {
    try {
        const response = await api.post("/register", {
            username,
            email,
            password
        },{
            withCredentials: true
        })
        return response.data;
    }
    catch (error) {
        throw error;
    }
}