import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials: true
})

export async function register(username, email, password) {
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

export async function login(username, password) {

    try{
        const response = await api.post("/login", {
            username,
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

export async function getME() {
    try{
        const response = await api.get("/getME", {
            withCredentials: true
        })
        return response.data;
    }
    catch (error) {
        throw error;
    }
}