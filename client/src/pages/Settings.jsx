import { useAuth } from "../hooks/useAuth.js";
import Navbar from "../components/Navbar.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Settings = () => {
    document.title = "Fambir | Settings"
    const { user, loading } = useAuth();
    const [deleteClick, setDeleteClick] = useState(false);
    const navigate = useNavigate();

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
                <div>
                    <h1>Settings</h1>
                    <button onClick={handleDeleteClick}>Delete Account</button>
                </div>
                {deleteClick &&
                    <div>
                        <h1>Are you sure you want to delete your account?</h1>
                        <p>This decision will delete</p>
                    </div>
                }
            </div>
        </div>
    )
}

export default Settings