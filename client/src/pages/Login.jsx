import { useAuth } from "../hooks/useAuth.js";
import { useNavigate, Link } from "react-router-dom";
import { BarLoader } from "react-spinners";
import { Users, Calendar, Bell, Chrome } from "lucide-react";

const Login = () => {
  document.title = "Fambir | Login";
  const { user, loading, failed } = useAuth();
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL;

  return (
    <div className="bg-gray-950 min-h-screen text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      {loading ? (
        <div className="flex items-center justify-center min-h-screen">
          <BarLoader width={100} color="#fff" />
        </div>
      ) : (
        <div className="flex min-h-screen relative z-10">
          {/* Left Side - Branding */}
          <div className="flex-1 border-r border-gray-800 flex flex-col justify-center px-16 relative">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/10 to-transparent pointer-events-none" />

            <div className="relative z-10">
              <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4 pb-2">
                Fambir
              </h1>
              <p className="text-3xl text-gray-400 mb-12">
                Never forget family reminders
              </p>

              {/* Feature highlights */}
              <div className="space-y-6 mt-16">
                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/30 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white font-semibold">
                      Family Management
                    </h3>
                    <p className="text-gray-500">
                      Keep track of all your family members
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white font-semibold">
                      Birthday Reminders
                    </h3>
                    <p className="text-gray-500">
                      Never miss an important celebration
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-400">
                  <div className="w-12 h-12 bg-pink-500/10 border border-pink-500/30 rounded-xl flex items-center justify-center">
                    <Bell className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white font-semibold">
                      Smart Notifications
                    </h3>
                    <p className="text-gray-500">
                      Get notified at the right time
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="flex-1 flex items-center justify-center px-8">
            <div className="w-full max-w-md">
              <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl">
                <div className="text-center mb-8">
                  <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>
                  <p className="text-gray-500">Sign in to continue to Fambir</p>
                </div>

                <button
                  onClick={() => navigate(`${API_URL}/auth/google`)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all h-14 rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-3 cursor-pointer"
                >
                  <Chrome className="w-5 h-5" />
                  Continue with Google
                </button>

                <Link
                  to="/email"
                  className="w-full mt-4 h-14 rounded-xl font-medium border border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 transition-all flex items-center justify-center text-gray-300 hover:text-white"
                >
                  Log in to your existing family
                </Link>

                <div className="mt-6 pt-6 border-t border-gray-800">
                  <p className="text-center text-sm text-gray-500">
                    We use cookies to keep you logged in and provide the best
                    experience.
                  </p>
                </div>
              </div>

              <p className="text-center text-gray-600 text-sm mt-6">
                By continuing, you agree to our Terms of Service and Privacy
                Policy
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
