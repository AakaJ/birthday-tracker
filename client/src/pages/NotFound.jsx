import { useAuth } from "../hooks/useAuth";
import Navbar from "../components/Navbar";
import { Home, SearchX, ArrowLeft } from 'lucide-react';
import { useNavigate } from "react-router-dom";

const NotFound = () => {
    document.title = "Fambir | Error 404. Page Not Found";
    const { user } = useAuth();
    const navigate = useNavigate();
    
    return (
        <div className="flex bg-gray-950 text-white min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {user && <Navbar />}

      {user && 
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="max-w-2xl w-full text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <h1 className="text-9xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4 pb-2">
              404
            </h1>
          </div>

          {/* Error Card */}
          <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-10 rounded-3xl shadow-2xl mb-6">
            <div className="w-20 h-20 bg-gray-800/50 border border-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
              <SearchX className="w-10 h-10 text-gray-400" />
            </div>
            
            <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
            <p className="text-xl text-gray-400 mb-8">
              The page you're looking for doesn't exist or has been moved.
            </p>

            {/* Action Buttons */}
            <div className="flex gap-4 justify-center flex-wrap">
              <button 
                onClick={() => navigate("/dashboard")}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all h-14 px-8 rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Home className="w-5 h-5" />
                Go to Dashboard
              </button>
              <button 
                onClick={() => window.history.back()}
                className="bg-gray-800/50 hover:bg-gray-800 transition-all h-14 px-8 rounded-xl border border-gray-800 font-medium flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </button>
            </div>
          </div>

          {/* Additional Help Text */}
          <p className="text-gray-600 text-sm">
            If you believe this is a mistake, please contact support.
          </p>
        </div>
      </div>
        }
    </div>
    )
}

export default NotFound