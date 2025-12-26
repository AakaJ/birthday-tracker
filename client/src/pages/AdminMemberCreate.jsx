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
            <form onSubmit={createMember}>
                <input type="text" value={data.name} onChange={(e) => setData({...data, name: e.target.value})} placeholder="Name" required />
                <input type="date" value={data.birthday} onChange={(e) => setData({...data, birthday: e.target.value})} placeholder="Date of Birth" required />
                <input type="email" value={data.email} onChange={(e) => setData({...data, email: e.target.value})} placeholder="Email" required />
                <button type="submit">{loading ? "Creating" : "Create"}</button>
                <button type="button" onClick={() => navigate("/dashboard")}>Back</button>
            </form>
            {failed && <p>Failed creating member</p>}
        </div>
    )
}

export default AdminMemberCreate