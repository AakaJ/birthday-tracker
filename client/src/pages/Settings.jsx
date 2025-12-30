import { useAuth } from "../hooks/useAuth.js";
import Navbar from "../components/Navbar.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { formatDate } from "../hooks/useFormatDate.js";
import { BarLoader } from "react-spinners";

const Settings = () => {
    document.title = "Fambir | Settings"
    const { user, loading } = useAuth();
    const [deleteClick, setDeleteClick] = useState(false);
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

    const handleDeleteClick = () => {
        if (deleteClick) {
            setDeleteClick(false);
        } else {
            setDeleteClick(true);
        }
    }
  
    return (
        <div className="bg-gray-800 text-white min-h-dvh">
            <div className="flex">
                <Navbar />
                <div className="p-2.5">
                    {loading ?
                        <BarLoader width={100} color="#fff" />
                        :
                        <div>
                            <h1 className="text-3xl mb-3">Settings</h1>
                            {user?.avatar && <img src={user.avatar} className="rounded-full" />}
                            <h1 className="text-2xl">{user.username}</h1>
                            <p>Created At: {formatDate(user.createdAt)}</p>
                            <button onClick={handleDeleteClick} className="w-75 h-12.5 rounded-xl border-red-500 border bg-red-500/10 hover:bg-red-500/20 transition-all cursor-pointer">Delete Account</button>
                        </div>
                    }
                </div>
                {deleteClick &&
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
                        <div className="border border-gray-500 p-3 rounded-xl">
                            <h1 className="text-xl">Are you sure you want to delete your account?</h1>
                            <p>This decision will delete your families and your account</p>
                            <div className="flex gap-2.5 mt-2.5">
                                <button onClick={() => navigate(`${API_URL}/settings/delete`)} className="border border-red-500 bg-red-500/10 hover:bg-red-500/20 h-12.5 flex-1 rounded-xl cursor-pointer transition-all">Delete </button>
                                <button onClick={handleDeleteClick} className="border border-blue-500 bg-blue-500/10 hover:bg-blue-500/20 h-12.5 flex-1 rounded-xl cursor-pointer transition-all">Back</button>
                            </div>
                        </div>
                    </div>
                }
            </div>
        </div>
    )
}

export default Settings