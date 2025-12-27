import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useFamily } from "../hooks/useFamily";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { BarLoader } from "react-spinners";

const FamilyCreate = () => {
    const { user } = useAuth();
    const { family, loading } = useFamily();
    const [data, setData] = useState({
        name: "",
        origin: "",
    })
    const [failed, setFailed] = useState(false);
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

    const createFamily = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/family/create`, data, {
                withCredentials: true
            })

            navigate("/dashboard");
        } catch (err) {
            console.error(`Failed creating family: ${err}`);
            setFailed(true);
        }
    }
  
    return (
        <div className="bg-gray-800 text-white flex">
            {!user && navigate("/")}
            <Navbar />
            <div className="relative w-full">
                {loading ?
                    <BarLoader width={100} color="#fff" />
                    :
                    !family ?
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <form onSubmit={createFamily} className="border border-gray-500 p-2.5 rounded-xl flex flex-col gap-2.5 w-100 bg-gray-900">
                                <input type="text" value={data.name} placeholder="Enter your family name" onChange={(e) => setData({...data, name: e.target.value})} className="w-93.75 ml-auto mr-auto p-2.5 bg-gray-800 rounded-xl outline-0 h-12.5" />
                                <input type="text" value={data.origin} placeholder="Enter your origin country" onChange={(e) => setData({...data, origin: e.target.value})} className="w-93.75 ml-auto mr-auto p-2.5 bg-gray-800 rounded-xl outline-0 h-12.5" />
                                <div className="flex gap-2.5">
                                    <button type="submit" className="w-93.75 h-12.5 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500 rounded-xl transition-all cursor-pointer flex-1">Create</button>
                                    <button type="button" className="w-93.75 h-12.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500 rounded-xl transition-all cursor-pointer flex-1" onClick={() => navigate("/management")}>Back</button>
                                </div>
                                {failed && <p>Failed to create the family</p>}
                            </form>
                        </div>
                        :
                        <p>You are already in a family. Please leave your current one if you wish to create a new family.</p>
                }
            </div>
        </div>
    )
}

export default FamilyCreate