import { useAuth } from "../hooks/useAuth.js";
import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton.jsx";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { BarLoader } from "react-spinners";
import { LayoutDashboard, Users, Settings, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, loading, failed } = useAuth();
    const navigate = useNavigate();

    if(!loading && !user) {
        navigate("/");
    }
  
    return (
        <nav className="min-h-screen border-r w-72 border-gray-800 bg-gray-950 flex flex-col">
      <div className="p-6 flex-1">
        {/* Logo */}
        <Link to="/dashboard" className="block mb-16">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Fambir
          </h1>
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-col gap-3">
          <NavLink 
            to="/dashboard" 
            className={({ isActive }) => 
              isActive 
                ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/50 h-12 flex items-center px-4 rounded-xl gap-3 text-white font-medium transition-all" 
                : "bg-gray-900/50 border border-gray-800 h-12 flex items-center rounded-xl px-4 hover:bg-gray-800/50 transition-all hover:border-gray-700 gap-3 text-gray-400 hover:text-white"
            }
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </NavLink>

          <NavLink 
            to="/management" 
            className={({ isActive }) => 
              isActive 
                ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/50 h-12 flex items-center px-4 rounded-xl gap-3 text-white font-medium transition-all" 
                : "bg-gray-900/50 border border-gray-800 h-12 flex items-center rounded-xl px-4 hover:bg-gray-800/50 transition-all hover:border-gray-700 gap-3 text-gray-400 hover:text-white"
            }
          >
            <Users className="w-5 h-5" />
            Family Management
          </NavLink>

          <NavLink 
            to="/settings" 
            className={({ isActive }) => 
              isActive 
                ? "bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/50 h-12 flex items-center px-4 rounded-xl gap-3 text-white font-medium transition-all" 
                : "bg-gray-900/50 border border-gray-800 h-12 flex items-center rounded-xl px-4 hover:bg-gray-800/50 transition-all hover:border-gray-700 gap-3 text-gray-400 hover:text-white"
            }
          >
            <Settings className="w-5 h-5" />
            Settings
          </NavLink>
        </div>
      </div>

      {/* User Profile Section */}
      {loading ? (
        <BarLoader width={100} color="#fff" />
      ) : (
        <div className="border-t border-gray-800 p-6">
          <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 p-4 rounded-2xl">
            <div className="flex items-center gap-3 mb-3">
              {user?.avatar && (
                <img 
                  src={user.avatar} 
                  alt="User avatar"
                  className="w-12 h-12 rounded-full ring-2 ring-purple-500/50" 
                />
              )}
              <h1 className="text-xl font-semibold text-white">{user.username}</h1>
            </div>
            <LogoutButton />
          </div>
        </div>
      )}
    </nav>
    )
}

export default Navbar