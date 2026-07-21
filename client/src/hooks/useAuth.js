import { checkLogIn } from "../services/api.service.js";
import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const interceptorId = useRef(null);

    useEffect(() => {
        interceptorId.current = axios.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error?.response?.status === 401) {
                    const currentPath = location.pathname + location.search;

                    if (location.pathname !== "/") {
                        navigate(`/?redirect=${encodeURIComponent(currentPath)}`);
                    }
                }
                return Promise.reject(error);
            }
        );

        return () => {
            if (interceptorId.current !== null) {
                axios.interceptors.response.eject(interceptorId.current);
            }
        };
    }, [navigate, location]);

    const checkAuth = async () => {
        try {
            const response = await checkLogIn();
            setUser(response.data.user);
            console.log(response.data);
            setFailed(false);
        } catch (err) {
            setFailed(true);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    // Separate useEffect to handle redirect after user state is set
    useEffect(() => {
        if (!loading && user && location.pathname === "/") {
            const urlParams = new URLSearchParams(location.search);
            const redirect = urlParams.get('redirect');
            
            if (redirect && redirect !== '/') {
                navigate(redirect, { replace: true });
            } else {
                navigate('/dashboard', { replace: true });
            }
        }
    }, [user, loading, location, navigate]);

    return { user, loading, failed, refetch: checkAuth };
};