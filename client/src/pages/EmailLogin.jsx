import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const EmailLogin = () => {
    const [data, setData] = useState({
        email: "",
    })
    const [code, setCode] = useState({
        email: "",
        code: "",
    });
    const [codeReady, setCodeReady] = useState(false);
    const navigate = useNavigate();

    const API_URL = import.meta.env.VITE_API_URL;

    const emailLogin = async (e) => {
        e.preventDefault();
        
        try {
            const response = await axios.post(`${API_URL}/email/request`, data);
            console.log(response.data);

            console.log("Sent")

            if (response) {
                setCodeReady(true);
                setCode({
                    email: data.email,
                })
            }
        } catch (err) {
            console.error(`Failed loggin you in ${err}`);
        }
    }

    const codeLogin = async (e) => {
        e.preventDefault();
        
        try {
            const response = await axios.post(`${API_URL}/email/verify`, code, {
                withCredentials: true,
            });
            console.log(response.data);

            if (response) {
                navigate("/dashboard");
            }
        } catch (err) {
            console.error(`Failed code login: ${err}`);
        }
    }
    
    return (
        <div>
            <h1>Email login</h1>
            <form onSubmit={emailLogin}>
                <input type="text" placeholder="Enter your email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} required />
                <button type="submit">Request Access</button>
            </form>
            {codeReady && (
                <div>
                    <form onSubmit={codeLogin}>
                        <input type="text" value={code.code} onChange={(e) => setCode({...code, code: e.target.value})} placeholder="Enter code" required />
                        <button type="submit">Log in</button>
                    </form>
                </div>
            )}
        </div>
  )
}

export default EmailLogin