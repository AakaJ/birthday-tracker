import { useNavigate } from "react-router-dom"

const LogoutButton = () => {
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;
  
    return (
        <button onClick={() => navigate(`${API_URL}/auth/google/logout`)} className="w-68.75 bg-red-500/10 h-10 mt-2.5 rounded-xl border-red-500 border hover:bg-red-500/20 cursor-pointer transition-all">Log out</button>
    )
}

export default LogoutButton