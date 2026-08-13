import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
})

export async function register({ username, email, password }) {

    try {
        const response = await api.post("/api/auth/register", {
            username, email, password
        })


        return response.data
    } catch (err) {
       throw err;
    }

}

export async function login({ email, password }) {

    try {
        const response = await api.post("/api/auth/login", {
            email, password
        })
        //   console.log(response);
        return response.data;
    } catch (err) {
     throw err;

    }
}


export async function logout() {

    try {
        const response = await api.post("/api/auth/logout");

        return response.data;
    } catch (err) {
       throw err;

    }

}

export async function getMe({ accessToken }) {

    try {
        const response = await api.get("/api/auth/getMe", {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        })
        return response.data
    } catch (err) {
       throw err;

    }

}


export async function refreshToken() {

    try {
        const response = await api.post("/api/auth/refreshToken")
        return response.data
    } catch (err) {
       throw err;

    }

}
