import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";

const AdminMemberCreate = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({
        name: "",
        birthday: "",
        email: "",
    })
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);
    const API_URL = import.meta.env.VITE_API_URL;
    const { user } = useAuth();

    const createMember = async (e) => {
        e.preventDefault();
        setLoading(true);
        setFailed(false);
        try{
            const response = await axios.post(`${API_URL}/family/admin/create/${user.family_id}`, data, {
                withCredentials: true
            })
            console.log(response.data);
        } catch (err) {
            console.error(`Failed creating member: ${err}`);
            setFailed(true);
        } finally {
            setLoading(false);
            if (!failed) {
                navigate("/dashboard");
            }
        }
    }
  
    return (
        <div className="flex bg-gray-800 min-h-dvh text-white">
            <Navbar />
            <div className="relative w-full">
                <form onSubmit={createMember} className="flex flex-col gap-2.5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border border-gray-500 p-2.5 rounded-xl bg-gray-900">
                    <input type="text" value={data.name} onChange={(e) => setData({...data, name: e.target.value})} placeholder="Name" required className="w-100 h-12.5 p-2.5 rounded-xl outline-0 bg-gray-800" />
                    <input type="date" value={data.birthday} onChange={(e) => setData({...data, birthday: e.target.value})} placeholder="Date of Birth" required className="w-100 h-12.5 p-2.5 rounded-xl outline-0 bg-gray-800" />
                    <input type="email" value={data.email} onChange={(e) => setData({...data, email: e.target.value})} placeholder="Email" required className="w-100 h-12.5 p-2.5 rounded-xl outline-0 bg-gray-800" />
                    <div className="flex gap-2.5">
                        <button type="submit" className="bg-blue-500/10 hover:bg-blue-500/20 transition-all cursor-pointer rounded-xl h-12.5 border border-blue-500 flex-1">{loading ? "Creating" : "Create"}</button>
                        <button type="button" className="bg-red-500/10 hover:bg-red-500/20 transition-all cursor-pointer rounded-xl h-12.5 border border-red-500 flex-1" onClick={() => navigate("/management")}>Back</button>
                    </div>
                </form>
            </div>
            {failed && <p>Failed creating member</p>}
        </div>
    )
}

export default AdminMemberCreate