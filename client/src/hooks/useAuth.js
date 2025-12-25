import { checkLogIn } from "../services/api.service.js";
import { useState, useEffect } from "react";

export const useAuth = () => {
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    const checkAuth = async () => {
        try{
            const response = await checkLogIn();
            setUser(response.data.user);
            console.log(response.data);
        } catch (err) {
            setFailed(true);
            setUser(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        checkAuth();
    }, [])

    return { user, loading, failed, refetch: checkAuth }
}