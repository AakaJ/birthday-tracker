import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Users, User, Calendar, Mail, Clock, CheckCircle, AlertCircle, BookOpen } from 'lucide-react';

const MemberCreate = () => {
  document.title = "Fambir | Family Invite";
  const [data, setData] = useState({
    name: "",
    birthday: "",
    email: "",
    bio: "",
  });
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inviteData, setInviteData] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL;
  const { token } = useParams();
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-UK", {
      month: "short",
      day: "numeric",
      year: "numeric",
      minute: "numeric",
      hour: "numeric",
      hour12: true
    })
  }

  const getInviteInfo = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/invites/${token}`);
      setInviteData(response.data);
    } catch (err) {
      console.error(`Failed fetching invite info: ${err}`);
    }
  }

  const acceptInvite = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_URL}/api/invites/${token}/accept`, data);
      navigate("/invite/accept")
    } catch (err) {
      console.error(`Failed accepting invite: ${err}`);
    }
  }

  useEffect(() => {
    getInviteInfo();
  }, [])
  
  return (
    <div className="bg-gray-950 min-h-screen text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="flex items-center justify-center min-h-screen p-8 relative z-10">
        {!inviteData?.familyName ? (
          <div className="bg-gray-900/90 backdrop-blur-xl border border-red-500/50 p-8 rounded-3xl shadow-2xl max-w-md text-center">
            <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-red-400" />
            </div>
            <h1 className="text-2xl font-bold mb-3">Invalid Invite</h1>
            <p className="text-gray-400">{inviteData.error}</p>
          </div>
        ) : (
          <div className="w-full max-w-lg">
            {/* Header */}
            <div className="mb-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/20">
                <Users className="w-8 h-8" />
              </div>
              <h1 className="text-4xl font-bold mb-2">Join the Family</h1>
              <p className="text-gray-500">You've been invited to join a family group</p>
            </div>

            {/* Invite Info Card */}
            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-xl border border-purple-500/50 p-6 rounded-2xl mb-6 shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <Users className="w-6 h-6 text-purple-400" />
                <div>
                  <p className="text-sm text-gray-400">Invitation from</p>
                  <h2 className="text-2xl font-bold text-white">{inviteData.familyName}</h2>
                </div>
              </div>
              <div className="flex items-center gap-2 text-gray-400 text-sm pt-3 border-t border-white/10">
                <Clock className="w-4 h-4" />
                <span>Expires: {formatDate(inviteData.expiresAt)}</span>
              </div>
            </div>

            {/* Form Card */}
            <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl">
              <h3 className="text-xl font-semibold mb-5">Your Information</h3>
              
              <div className="space-y-5">
                {/* Name Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    placeholder="Enter your full name" 
                    value={data.name} 
                    onChange={(e) => setData({...data, name: e.target.value})} 
                    className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-gray-600"
                  />
                </div>

                {/* Birthday Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Date of Birth
                  </label>
                  <input 
                    type="date" 
                    value={data.birthday} 
                    onChange={(e) => setData({...data, birthday: e.target.value})} 
                    className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>

                {/* Email Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    placeholder="email@example.com" 
                    value={data.email} 
                    onChange={(e) => setData({...data, email: e.target.value})} 
                    className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-gray-600"
                  />
                </div>
                {/*Bio input*/}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Bio
                  </label>
                  <input 
                    type="text" 
                    placeholder="Write something about yourself" 
                    value={data.bio} 
                    onChange={(e) => setData({...data, bio: e.target.value})} 
                    className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-gray-600"
                  />
                </div>
              </div>

              {/* Error Message */}
              {failed && (
                <div className="mt-5 p-4 bg-red-900/20 border border-red-500/50 rounded-xl flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <p className="text-red-400 text-sm">Failed to accept invite. Please try again.</p>
                </div>
              )}

              {/* Submit Button */}
              <button 
                onClick={acceptInvite}
                disabled={loading || !data.name || !data.birthday || !data.email}
                className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed transition-all h-14 rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                {loading ? "Joining..." : "Accept Invite & Join"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MemberCreate