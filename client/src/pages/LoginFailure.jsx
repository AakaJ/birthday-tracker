import { useNavigate } from "react-router-dom"
import { AlertCircle, LogIn, RefreshCw } from 'lucide-react';

const LoginFailure = () => {
    const navigate = useNavigate();
  
    return (
        <div className="bg-gray-950 min-h-screen text-white relative overflow-hidden flex items-center justify-center p-8">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-red-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="max-w-2xl w-full text-center relative z-10">
        {/* Error Number */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent mb-4 pb-2">
            500
          </h1>
        </div>

        {/* Error Card */}
        <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-10 rounded-3xl shadow-2xl mb-6">
          <div className="w-20 h-20 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-400" />
          </div>
          
          <h2 className="text-4xl font-bold mb-4">Authentication Failed</h2>
          <div className="text-xl text-gray-400 mb-2">
            <p className="mb-3">There was an issue logging you in.</p>
            <p>Please try again later or contact support if the problem persists.</p>
          </div>

          {/* Error Details Box */}
          <div className="bg-red-900/10 border border-red-500/30 p-4 rounded-xl mt-6 mb-8">
            <p className="text-sm text-red-400">
              Error Code: 500 - Internal Server Error
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center flex-wrap">
            <button 
              onClick={() => navigate("/")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all h-14 px-8 rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              Try Logging In Again
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="bg-gray-800/50 hover:bg-gray-800 transition-all h-14 px-8 rounded-xl border border-gray-800 font-medium flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Refresh Page
            </button>
          </div>
        </div>

        {/* Additional Help Text */}
        <p className="text-gray-600 text-sm">
          If this issue continues, please contact our support team for assistance.
        </p>
      </div>
    </div>
    )
}

export default LoginFailure