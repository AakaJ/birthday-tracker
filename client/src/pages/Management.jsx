import { useFamily } from "../hooks/useFamily";
import { useAuth } from "../hooks/useAuth";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { BarLoader } from "react-spinners";
import axios from "axios";

const Management = () => {
    const { family, loading, failed } = useFamily();
    const { user } = useAuth();
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const deleteFamily = async () => {
        try{
            const response = await axios.delete(`${API_URL}/family/delete/${user.family_id}`, {
                withCredentials: true
            });
            console.log(response.data);
            window.location.reload();
        } catch (err) {
            console.error(`Failed deleting family: ${err}`);
        }
    }
  
    return (
        <div className="flex bg-gray-800 text-white">
            <Navbar />
            <div className="min-h-dvh">
                {loading ? 
                    <BarLoader width={100} color="#fff" />
                    :
                    !family ?
                        <div className="flex items-center justify-center">
                            <div>
                                <h1>No family found.</h1>
                                <p>Create one here: <a href="/create" className="underline">Create</a></p>
                            </div>
                        </div>
                        :
                        <div>
                            <button onClick={deleteFamily}>Delete current family</button>
                            <button onClick={() => navigate("/admin/member/create")}>Add Members</button>
                        </div>
                }
                {failed && <p>Failed loading family</p>}
            </div>
        </div>
    )
}

export default Management