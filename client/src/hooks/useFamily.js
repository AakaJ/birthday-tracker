import { fetchFamily } from "../services/api.service";
import { useState, useEffect } from "react";

export const useFamily = () => {
    const [family, setFamily] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    const getFamily = async () => {
        try{
            const response = await fetchFamily();
            setFamily(response.data.family);
            console.log(response.data);
        } catch (err) {
            setFailed(true);
            setFamily(null);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getFamily();
    }, [])

    return { family, loading: loading, failed, refetch: getFamily }
}