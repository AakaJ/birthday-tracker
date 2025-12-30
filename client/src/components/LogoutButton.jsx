import { useNavigate } from "react-router-dom"
import { LogOut } from 'lucide-react';

const LogoutButton = () => {
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;
  
    return (
        <button 
      onClick={() => navigate(`${API_URL}/auth/google/logout`)} 
      className="w-full bg-gray-800/50 hover:bg-red-900/30 border border-gray-800 hover:border-red-500/50 h-10 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
    >
      <LogOut className="w-4 h-4" />
      Log out
    </button>
    )
}

export default LogoutButton