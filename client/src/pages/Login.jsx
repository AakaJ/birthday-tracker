import { useAuth }  from "../hooks/useAuth.js";
import { useNavigate } from "react-router-dom";
import { BarLoader } from "react-spinners";

const Login = () => {
  document.title = "Fambir | Login";
  const { user, loading, failed } = useAuth();
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  if(!loading && user) {
    navigate("/dashboard");
  }

  return (
    <div className="bg-gray-900 min-h-dvh text-white/80">
      {loading ?
        <BarLoader width={100} color="#fff" />
        :
          <div className="flex">
            <div className="flex-1 border-r-gray-500 border-r min-h-dvh flex flex-col justify-center bg-linear-to-tl from-gray-900 to-blue-900/50">
              <h1 className="text-4xl ml-5">Fambir</h1>
              <p className="ml-5 text-2xl">Never forget family reminders</p>
            </div>
            <div className="ml-auto mr-auto border-gray-500 p-2.5 flex-1 flex items-center justify-center">
              <div className="border border-gray-500 p-2.5 rounded-xl bg-gray-950">
                <h1 className="text-center text-3xl mb-5 ">Log in</h1>
                <button onClick={() => navigate(`${API_URL}/auth/google`)} className="border border-blue-500 bg-blue-500/10 hover:bg-blue-500/20 transition-all w-85 h-12.5 rounded-xl cursor-pointer">Authenticate with google</button>
                <p className="text-center text-gray-400 mt-2.5">We use cookies to keep you logged in.</p>
              </div>
            </div>
          </div>
      }
    </div>
  )
}

export default Login