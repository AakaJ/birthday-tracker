import { useState, useEffect } from "react";
import { getBirthdays } from "../services/api.service.js";

export const useBirthdays = () => {
    const [today, setToday] = useState([]);
    const [nextWeek, setNextWeek] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    const fetchBirthdays = async () => {
        try{
            const response = await getBirthdays();
            setToday(response.data.today);
            setNextWeek(response.data.nextWeek);
            console.log(response.data);
        } catch (err) {
            setFailed(true);
            setToday([]);
            setNextWeek([]);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBirthdays();
    }, [])

    return { today, nextWeek, loading, failed, refetch: fetchBirthdays};
}