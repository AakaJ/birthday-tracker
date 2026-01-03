import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { BarLoader } from "react-spinners";
import Navbar from "../components/Navbar.jsx";
import { useFamily } from "../hooks/useFamily.js";
import { useState } from "react";
import { formatDate } from "../hooks/useFormatDate.js";
import { useBirthdays } from "../hooks/useBirthdays.js";
import { Users, Cake, Calendar, Sparkles, X, ChevronRight } from 'lucide-react'
import axios from "axios";

const Dashboard = () => {
  document.title = "Fambir | Dashboard"
  const { user, loading: userLoading } = useAuth();
  const { family, loading: famLoading } = useFamily();
  const { today, nextWeek, loading: birthdayLoading } = useBirthdays();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;
  const [memberListClick, setMemberListClick] = useState(false);

  const generateInvite = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/families/${family._id}/invites`, {
        withCredentials: true,
      })
      handleCopy(response.data.inviteLink);
    } catch (err) {
      console.error(`Failed to generate invite: ${err}`)
    }
  }

  const handleCopy = async (inviteLink) => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const handleMemberListClick = () => {
    if (memberListClick) {
      setMemberListClick(false);
    } else {
      setMemberListClick(true);
    }
  }

  return (
    <div className="text-white bg-gray-950 min-h-screen flex">
      <Navbar />
      <div className="relative flex-1 min-h-screen overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        
        {famLoading ? (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <BarLoader width={100} color="#fff" />
          </div>
        ) : !userLoading && !family ? (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl">
              <Users className="w-16 h-16 mx-auto mb-4 text-purple-400" />
              <p className="text-lg">No family. Create one at <a href="/management" className="text-purple-400 hover:text-purple-300 underline transition-colors">Family Management</a></p>
            </div>
          </div>
        ) : !userLoading && !famLoading && family && family.members && family.members.length === 0 === 0 ? (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md px-4">
            <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl transform transition-transform duration-300">
              <Users className="w-16 h-16 mx-auto mb-6 text-purple-400" />
              <p className="text-2xl font-semibold mb-6 text-center">Add members to get started</p>
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all h-14 rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 mb-4" onClick={() => navigate("/admin/member/create")}>
                Add member
              </button>
              <div className="pt-4 border-t border-gray-800">
                <p className="text-sm text-gray-500 mb-3 text-center">Or send a creation link</p>
                <button onClick={generateInvite} className="w-full bg-gray-800/50 hover:bg-gray-800 border border-yellow-600/50 h-14 rounded-xl transition-all font-medium flex items-center justify-center gap-2">
                  {copied ? (
                    <>
                      <span className="text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8 relative z-10">
            {!userLoading && !famLoading &&
            <div className="mb-12 bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-xl">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-8 h-8 text-purple-400" />
                <h1 className="text-lg text-gray-500 font-medium">Family Dashboard</h1>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3 pb-2">
                {family.family_name}
              </h1>
              <div className="flex items-center gap-2 text-gray-500">
                <Calendar className="w-4 h-4" />
                <p>Origin: {family.origin}</p>
              </div>
            </div>
            }
            {/* Members Section */}
            <div className="mb-12">
              <div className="text-3xl font-bold mb-6 flex items-center justify-between">
                <h2 className="flex gap-3">
                  <Users className="w-8 h-8 text-blue-400" />
                  Family Members
                </h2>
                <button 
                  onClick={handleMemberListClick} 
                  className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 hover:border-purple-500/50 px-6 py-3 rounded-xl transition-all flex items-center gap-3 group hover:bg-gray-800/90"
                >
                  <Users className="w-5 h-5 text-purple-400" />
                  <span className="text-lg font-medium">See Member List</span>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                </button>
              </div>
              <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                {!userLoading && !famLoading &&
                family.members.map((member, index) => (
                  <div 
                    key={member._id} 
                    className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl min-w-64 hover:bg-gray-800/90 transition-all duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-2xl font-bold mb-4 shadow-lg">
                      {member.name.charAt(0)}
                    </div>
                    <h1 className="text-2xl font-semibold mb-2">{member.name}</h1>
                    <p className="text-gray-500 flex items-center gap-2">
                      <Cake className="w-4 h-4" />
                      {formatDate(member.birthday)}
                    </p>
                  </div>
                ))
                }
              </div>
            </div>
            {/* Birthdays Today Section */}
            <div className="mb-12">
              <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
                Birthdays Today
              </h1>
              <div className="flex flex-wrap gap-4">
                {birthdayLoading ? (
                  <BarLoader width={100} color="#fff" />
                ) : !birthdayLoading && today.length === 0 ? (
                  <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl text-gray-500">
                    <p>No birthdays today. Check back soon!</p>
                  </div>
                ) : (
                  today.map((birthday, i) => (
                    <div 
                      key={i} 
                      className="bg-gradient-to-br from-yellow-600/20 to-pink-600/20 backdrop-blur-xl border border-yellow-600/50 p-6 rounded-2xl w-64 transition-all duration-300 shadow-lg shadow-yellow-500/10 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full blur-2xl" />
                      <Cake className="w-12 h-12 text-yellow-400 mb-4 relative z-10" />
                      <h1 className="text-2xl font-bold mb-2 relative z-10">{birthday.name}</h1>
                      <p className="text-gray-400 relative z-10">{formatDate(birthday.birthday)}</p>
                      <div className="absolute bottom-2 right-2 text-4xl opacity-20">🎉</div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Birthdays This Week Section */}
            <div>
              <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-blue-400" />
                Upcoming Birthdays
              </h1>
              <div className="flex flex-wrap gap-4">
                {birthdayLoading ? (
                  <BarLoader width={100} color="#fff" />
                ) : !birthdayLoading && nextWeek.length === 0 ? (
                  <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl text-gray-500">
                    <p>No birthdays next week. Check back later!</p>
                  </div>
                ) : (
                  nextWeek.map((birthday, i) => (
                    <div 
                      key={i} 
                      className="bg-gray-900/90 backdrop-blur-xl border border-blue-600/50 p-6 rounded-2xl w-64 hover:bg-gray-800/90 transition-all duration-300"
                    >
                      <Cake className="w-10 h-10 text-blue-400 mb-4" />
                      <h1 className="text-2xl font-bold mb-2">{birthday.name}</h1>
                      <h1 className="text-gray-400">{formatDate(birthday.birthday)}</h1>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>  
        )}
      </div>
      {memberListClick && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-gray-900/95 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl max-w-2xl w-full shadow-2xl max-h-[80vh] flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/30 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-purple-400" />
                </div>
                <h1 className="text-3xl font-bold">Family Members</h1>
              </div>
              <button 
                onClick={() => setMemberListClick(false)}
                className="w-10 h-10 bg-gray-800/50 hover:bg-gray-800 border border-gray-800 rounded-xl flex items-center justify-center transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Loading State */}
            {famLoading ? (
              <div className="flex items-center justify-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
              </div>
            ) : !family || !family.members || family.members.length === 0 ? (
              // No Members State
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-16 h-16 bg-gray-800/50 border border-gray-700 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-gray-500" />
                </div>
                <p className="text-gray-500 text-lg">No members yet</p>
              </div>
            ) : (
              <>
                {/* Member Count */}
                <div className="mb-4 flex-shrink-0">
                  <p className="text-gray-400">
                    {family.members.length} {family.members.length === 1 ? 'member' : 'members'} in total
                  </p>
                </div>

                {/* Members List - Scrollable */}
                <div className="flex flex-col gap-3 overflow-y-auto custom-scrollbar flex-1">
                  {family.members.map((member) => (
                    <div 
                      key={member._id} 
                      className="bg-gray-800/50 border border-gray-700 p-5 rounded-2xl hover:bg-gray-800 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        {/* Avatar */}
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xl font-bold flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform">
                          {member.name.charAt(0)}
                        </div>
                        
                        {/* Member Info */}
                        <div className="flex-1">
                          <h2 className="text-xl font-semibold mb-1">{member.name}</h2>
                          <div className="flex items-center gap-2 text-gray-400">
                            <Cake className="w-4 h-4" />
                            <p className="text-sm">{formatDate(member.birthday)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Footer */}
            <div className="mt-6 pt-6 border-t border-gray-800 flex-shrink-0">
              <button 
                onClick={() => setMemberListClick(false)}
                className="w-full bg-gray-800/50 hover:bg-gray-800 border border-gray-800 h-12 rounded-xl transition-all font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
