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
            <div>
                {loading ?
                    <BarLoader width={100} color="#fff" />
                    :
                    !family ?
                        <div>
                            <form onSubmit={createFamily}>
                                <input type="text" value={data.name} placeholder="Enter your family name" onChange={(e) => setData({...data, name: e.target.value})} />
                                <input type="text" value={data.origin} placeholder="Enter your origin country" onChange={(e) => setData({...data, origin: e.target.value})} />
                                <button type="submit">Create</button>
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