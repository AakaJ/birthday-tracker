import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const checkLogIn = async () => {
    try{
        const response = await axios.get(`${API_URL}/auth/google/profile`, {
            withCredentials: true
        });
        return response;
    } catch (err) {
        console.error(`Failed checking log in status: ${err}`);
    }
}

export const fetchFamily = async () => {
    try{
        const response = await axios.get(`${API_URL}/family/user`, {
            withCredentials:true,
        })
        return response;
    } catch (err) {
        console.error(`Failed fetching family: ${err}`);
    }
}