import { useAuth } from "../hooks/useAuth.js";
import Navbar from "../components/Navbar.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { formatDate } from "../hooks/useFormatDate.js";
import { BarLoader } from "react-spinners";
import { User, Calendar, Trash2, AlertTriangle, ArrowLeft } from 'lucide-react';

const Settings = () => {
    document.title = "Fambir | Settings"
    const { user, loading } = useAuth();
    const [deleteClick, setDeleteClick] = useState(false);
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

    const handleDeleteClick = () => {
        if (deleteClick) {
            setDeleteClick(false);
        } else {
            setDeleteClick(true);
        }
    }
  
    return (
        <div className="bg-gray-950 text-white min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="flex">
        <Navbar />
        <div className="p-8 flex-1 relative z-10">
          {loading ? (
            <div className="flex items-center justify-center min-h-screen">
              <BarLoader width={100} color="#fff" />
            </div>
          ) : (
            <div className="max-w-3xl">
              <div className="mb-8">
                <h1 className="text-4xl font-bold mb-2">Settings</h1>
                <p className="text-gray-500">Manage your account and preferences</p>
              </div>

              {/* Profile Section */}
              <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-xl mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <User className="w-6 h-6 text-purple-400" />
                  <h2 className="text-2xl font-bold">Profile Information</h2>
                </div>
                
                <div className="flex items-center gap-6">
                  {user?.avatar && (
                    <img 
                      src={user.avatar} 
                      alt="User avatar"
                      className="w-24 h-24 rounded-full ring-4 ring-purple-500/50 shadow-lg" 
                    />
                  )}
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{user.username}</h1>
                    <div className="flex items-center gap-2 text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <p>Member since {formatDate(user.createdAt)}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="bg-gray-900/90 backdrop-blur-xl border border-red-600/50 p-8 rounded-3xl shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                  <h2 className="text-2xl font-bold">Danger Zone</h2>
                </div>
                <p className="text-gray-400 mb-6">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <button 
                  onClick={handleDeleteClick} 
                  className="bg-red-600 hover:bg-red-700 h-14 px-6 rounded-xl border-0 transition-all font-medium flex items-center gap-2 shadow-lg shadow-red-500/20"
                >
                  <Trash2 className="w-5 h-5" />
                  Delete Account
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Delete Account Modal */}
        {deleteClick && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-gray-900/95 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl max-w-md shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                </div>
                <h1 className="text-2xl font-bold">Delete Account?</h1>
              </div>
              <div className="mb-6">
                <p className="text-gray-400 mb-2">Are you sure you want to delete your account?</p>
                <p className="text-red-400 text-sm">This will permanently delete your families and all associated data.</p>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => navigate(`${API_URL}/settings/delete`)} 
                  className="flex-1 h-12 bg-red-600 hover:bg-red-700 transition-all border-0 rounded-xl font-medium flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Forever
                </button>
                <button 
                  onClick={handleDeleteClick} 
                  className="flex-1 h-12 bg-gray-800/50 hover:bg-gray-800 transition-all border border-gray-800 rounded-xl font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    )
}

export default Settings