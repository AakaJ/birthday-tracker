import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useFamily } from "../hooks/useFamily";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { BarLoader } from "react-spinners";
import { Users, Globe, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';

const FamilyCreate = () => {
    const { user } = useAuth();
    const { family, loading } = useFamily();
    const [data, setData] = useState({
        name: "",
        origin: "",
    })
    const [failed, setFailed] = useState(false);
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

    const createFamily = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/family/create`, data, {
                withCredentials: true
            })

            navigate("/dashboard");
        } catch (err) {
            console.error(`Failed creating family: ${err}`);
            setFailed(true);
        }
    }
  
    return (
        <div className="bg-gray-950 text-white flex min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {!user && navigate("/")}
      <Navbar />
      <div className="relative flex-1 flex items-center justify-center p-8">
        {loading ? (
          <BarLoader width={100} color="#fff" />
        ) : !family ? (
          <div className="w-full max-w-lg">
            {/* Header */}
            <div className="mb-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/20">
                <Users className="w-8 h-8" />
              </div>
              <h1 className="text-4xl font-bold mb-2">Create Your Family</h1>
              <p className="text-gray-500">Start your family journey by creating a new family group</p>
            </div>

            {/* Form Card */}
            <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl">
              <div className="space-y-5">
                {/* Family Name Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Family Name
                  </label>
                  <input 
                    type="text" 
                    value={data.name} 
                    placeholder="Enter your family name" 
                    onChange={(e) => setData({...data, name: e.target.value})} 
                    className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-gray-600"
                  />
                </div>

                {/* Origin Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    Origin
                  </label>
                  <input 
                    type="text" 
                    value={data.origin} 
                    placeholder="Enter your origin country" 
                    onChange={(e) => setData({...data, origin: e.target.value})} 
                    className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-gray-600"
                  />
                </div>
              </div>

              {/* Error Message */}
              {failed && (
                <div className="mt-5 p-4 bg-red-900/20 border border-red-500/50 rounded-xl flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <p className="text-red-400 text-sm">Failed to create the family. Please try again.</p>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 mt-8">
                <button 
                  onClick={createFamily}
                  disabled={loading || !data.name || !data.origin}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed transition-all h-12 rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  {loading ? "Creating..." : "Create Family"}
                </button>
                <button 
                  onClick={() => navigate("/management")}
                  className="flex-1 bg-gray-800/50 hover:bg-gray-800 transition-all h-12 rounded-xl border border-gray-800 font-medium flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gray-900/90 backdrop-blur-xl border border-yellow-600/50 p-8 rounded-3xl shadow-2xl max-w-md text-center">
            <div className="w-16 h-16 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-yellow-400" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Already in a Family</h2>
            <p className="text-gray-400 mb-6">
              You are already in a family. Please leave your current one if you wish to create a new family.
            </p>
            <button 
              onClick={() => navigate("/management")}
              className="w-full bg-gray-800/50 hover:bg-gray-800 transition-all h-12 rounded-xl border border-gray-800 font-medium flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Go to Management
            </button>
          </div>
        )}
      </div>
    </div>
    )
}

export default FamilyCreate