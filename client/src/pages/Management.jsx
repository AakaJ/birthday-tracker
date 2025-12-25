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
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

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
        <div className="bg-gray-800 text-white min-h-dvh">
            <div className="flex">
                <Navbar />
                <div className="flex justify-center items-center">
                    {loading ?
                        <BarLoader width={100} color="#fff" />
                        :
                        !failed && family ?
                            <div>
                                <button onClick={deleteFamily}>Delete current family</button>
                            </div>
                            :
                            <div className=" justify-center items-center">
                                <div className="w-75 border border-gray-500 flex-1">
                                    <p>No family found</p>
                                    <button onClick={() => navigate("/create")}>Create one</button>
                                </div>
                            </div>
                    }
                    {failed && <p>Something went wrong...</p>}
                </div>
            </div>
        </div>
    )
}

export default Management