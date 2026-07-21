import { useAuth } from "../hooks/useAuth.js";
import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton.jsx";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { BarLoader } from "react-spinners";
import { LayoutDashboard, Users, Settings, LogOut } from "lucide-react";
import { useFamily } from "../hooks/useFamily.js";

const Navbar = () => {
  const { user, loading, failed } = useAuth();
  const { family, loading: famLoading } = useFamily();
  const navigate = useNavigate();

  return (
    <nav className="w-72 bg-gray-950 border-r border-gray-800 h-screen sticky top-0 flex flex-col">
      {/* Top Section - Logo */}
      <div className="flex-shrink-0 p-6">
        <Link to="/dashboard" className="block mb-16">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Fambir
          </h1>
        </Link>
      </div>

      {/* Middle Section - Navigation Links */}
      <div className="flex-1 overflow-y-auto px-6">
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
          {!famLoading && !loading && user.family_id && user._id === family.family_admin && (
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
          )}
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

      {/* Bottom Section - User Profile - Always visible */}
      <div className="flex-shrink-0">
        {loading ? (
          <div className="p-6 border-t border-gray-800">
            <BarLoader width={100} color="#fff" />
          </div>
        ) : (
          <div className="p-6 border-t border-gray-800">
            <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-800 p-4 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                {user?.avatar && (
                  <img
                    src={user.avatar}
                    alt="User avatar"
                    className="w-12 h-12 rounded-full ring-2 ring-purple-500/50"
                  />
                )}
                <h1 className="text-xl font-semibold text-white">
                  {user.username}
                </h1>
              </div>
              <LogoutButton />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
