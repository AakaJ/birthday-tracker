import { useAuth } from "../hooks/useAuth.js";
import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton.jsx";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { BarLoader } from "react-spinners";

const Navbar = () => {
    const { user, loading, failed } = useAuth();
    const navigate = useNavigate();

    if(!loading && !user) {
        navigate("/");
    }
  
    return (
        <nav className="min-h-dvh border-r w-75 border-gray-500 bg-gray-900">
            <div className="p-3">
                <Link to="/dashboard" className="text-3xl">Fambir</Link>
                <div className="flex flex-col mt-25 gap-2">
                    <NavLink to="/dashboard" className={({ isActive }) => isActive ? "bg-blue-500/10 border border-blue-500 w-68.75 h-12.5 flex items-center p-2.5 rounded-xl" : "border border-white w-68.75 h-12.5 flex items-center rounded-xl p-2.5 hover:bg-blue-400/20 transition-all hover:border-blue-400"}>Dashboard</NavLink>
                    <NavLink to="/management" className={({ isActive }) => isActive ? "bg-blue-500/10 border border-blue-500 w-68.75 h-12.5 flex items-center p-2.5 rounded-xl" : "border border-white w-68.75 h-12.5 flex items-center rounded-xl p-2.5 hover:bg-blue-400/20 transition-all hover:border-blue-400"}>Family management</NavLink>
                    <NavLink to="/settings" className={({ isActive }) => isActive ? "bg-blue-500/10 border border-blue-500 w-68.75 h-12.5 flex items-center p-2.5 rounded-xl" : "border border-white w-68.75 h-12.5 flex items-center rounded-xl p-2.5 hover:bg-blue-400/20 transition-all hover:border-blue-400"}>Settings</NavLink>
                </div>
            </div>
            {loading ?
                <BarLoader width={100} color="#fff" />
                :
                <div className="absolute bottom-0 border-t ml-auto w-75 border-t-gray-500 p-2.5">
                    <div className="flex items-center gap-2.5">
                        {user?.avatar && <img src={user.avatar} className="w-12.5 rounded-full" />}
                        <h1 className="text-2xl">{user.username}</h1>
                    </div>
                    <LogoutButton />
                </div>
            }
        </nav>
    )
}

export default Navbar