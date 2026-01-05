import { useFamily } from "../hooks/useFamily";
import { useAuth } from "../hooks/useAuth";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { BarLoader } from "react-spinners";
import axios from "axios";
import { Trash2, UserPlus, UserMinus, Link2, AlertTriangle, ArrowLeft, Layers } from 'lucide-react';

const Management = () => {
    document.title = "Fambir | Family Management"
    const { family, loading, failed } = useFamily();
    const { user } = useAuth();
    const [deleteClick, setDeleteClick] = useState(false);
    const [removeMemberClick, setRemoveMemberClick] = useState(false);
    const [generateInviteClick, setGenerateInviteClick] = useState(false);
    const [copied, setCopied] = useState(false);
    const [invite, setInvite] = useState([]);
    const API_URL = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();

    const deleteFamily = async () => {
        try{
            await axios.delete(`${API_URL}/family/delete/${family._id}`, {
                withCredentials: true
            });
            window.location.reload();
        } catch (err) {
            console.error(`Failed deleting family: ${err}`);
        }
    }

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

    const handleCopy = async (inviteLink) => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

    const handleGenerateInviteClick = async () => {
        if (generateInviteClick) {
            setGenerateInviteClick(false);
        } else {
            setGenerateInviteClick(true);
            try {
                const response = await axios.get(`${API_URL}/api/families/${family._id}/invites`, {
                    withCredentials: true
                });
                setInvite(response.data);
                handleCopy(response.data.inviteLink);
            } catch (err) {
                console.error(`Failed generating an invite: ${err}`);
            }
        }
    }

    const removeMember = async (memberId) => {
        try{
            const response = await axios.delete(`${API_URL}/family/remove/member/${memberId}`, {
                withCredentials: true
            });
            window.location.reload();
        } catch (err) {
            console.error(`Failed removing member: ${err}`);
        }
    }

    const handleDeleteClick = () => {
        if (deleteClick) {
            setDeleteClick(false);
        } else {
            setDeleteClick(true);
        }
    }

    const handleRemoveMemberClick = () => {
        if (removeMemberClick) {
            setRemoveMemberClick(false);
        } else {
            setRemoveMemberClick(true);
        }
    }
  
    return (
        <div className="flex bg-gray-950 text-white min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <Navbar />
      <div className="min-h-screen flex-1 relative z-10">
        {loading ? (
          <div className="flex items-center justify-center min-h-screen">
            <BarLoader width={100} color="#fff" />
          </div>
        ) : !family ? (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl text-center">
              <h1 className="text-3xl font-bold mb-2">No family found</h1>
              <p className="text-gray-500 mb-6">Create one to get started!</p>
              <button 
                onClick={() => navigate("/create")} 
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-14 rounded-xl border-0 transition-all font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
              >
                <UserPlus className="w-5 h-5" />
                Create Family
              </button>
            </div>
          </div>
        ) : (
          <div className="p-8">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">Family Management</h1>
              <p className="text-gray-500">Manage your family members and settings</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button 
                onClick={handleDeleteClick} 
                className="bg-gray-900/90 backdrop-blur-xl border border-red-600/50 hover:bg-red-900/20 h-32 rounded-2xl transition-all p-6 flex flex-col items-start justify-between group"
              >
                <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Trash2 className="w-6 h-6 text-red-400" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-semibold">Delete Family</h2>
                  <p className="text-sm text-gray-500">Remove current family</p>
                </div>
              </button>

              <button 
                onClick={() => navigate("/admin/member/create")} 
                className="bg-gray-900/90 backdrop-blur-xl border border-blue-600/50 hover:bg-blue-900/20 h-32 rounded-2xl transition-all p-6 flex flex-col items-start justify-between group"
              >
                <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <UserPlus className="w-6 h-6 text-blue-400" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-semibold">Add Members</h2>
                  <p className="text-sm text-gray-500">Invite new family members</p>
                </div>
              </button>

              <button 
                onClick={handleRemoveMemberClick} 
                className="bg-gray-900/90 backdrop-blur-xl border border-red-600/50 hover:bg-red-900/20 h-32 rounded-2xl transition-all p-6 flex flex-col items-start justify-between group"
              >
                <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <UserMinus className="w-6 h-6 text-red-400" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-semibold">Remove Members</h2>
                  <p className="text-sm text-gray-500">Manage family members</p>
                </div>
              </button>

              <button 
                onClick={handleGenerateInviteClick} 
                className="bg-gray-900/90 backdrop-blur-xl border border-yellow-600/50 hover:bg-yellow-900/20 h-32 rounded-2xl transition-all p-6 flex flex-col items-start justify-between group"
              >
                <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Link2 className="w-6 h-6 text-yellow-400" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-semibold">Generate Invite</h2>
                  <p className="text-sm text-gray-500">Create invite link</p>
                </div>
              </button>
              <button 
                onClick={() => navigate("/create/sub-family")} 
                className="bg-gray-900/90 backdrop-blur-xl border border-green-600/50 hover:bg-green-900/20 h-32 rounded-2xl transition-all p-6 flex flex-col items-start justify-between group"
              >
                <div className="w-12 h-12 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Layers className="w-6 h-6 text-green-400" />
                </div>
                <div className="text-left">
                  <h2 className="text-xl font-semibold">Create Sub-Families</h2>
                  <p className="text-sm text-gray-500">Make a tree of families</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Remove Member Modal */}
        {removeMemberClick && !loading && family.members.length !== 0 && family?.members && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900/95 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl max-w-md w-full flex flex-col max-h-96 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <UserMinus className="w-8 h-8 text-red-400" />
                <h1 className="text-3xl font-bold">Remove Members</h1>
              </div>
              <div className="flex flex-col gap-3 mb-6 overflow-y-auto custom-scrollbar">
                {family.members.map((member) => (
                  <div className="flex justify-between items-center bg-gray-800/50 p-4 rounded-xl border border-gray-700" key={member._id}>
                    <h1 className="text-lg font-medium">{member.name}</h1>
                    <button 
                      onClick={() => removeMember(member._id)} 
                      className="bg-red-500/10 hover:bg-red-500/20 rounded-xl px-4 py-2 border border-red-500/50 transition-all flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <button 
                onClick={handleRemoveMemberClick} 
                className="bg-gray-800/50 hover:bg-gray-800 border border-gray-800 h-12 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            </div>
          </div>
        )}

        {/* Delete Family Modal */}
        {deleteClick && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900/95 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl max-w-md shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                </div>
                <h1 className="text-2xl font-bold">Delete Family?</h1>
              </div>
              <p className="text-gray-400 mb-6">This decision is permanent and cannot be undone!</p>
              <div className="flex gap-3">
                <button 
                  onClick={deleteFamily} 
                  className="flex-1 h-12 bg-red-600 hover:bg-red-700 transition-all border-0 rounded-xl font-medium flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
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

        {/* Generate Invite Modal */}
        {generateInviteClick && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900/95 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl max-w-md w-full shadow-2xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/30 rounded-xl flex items-center justify-center">
                  <Link2 className="w-6 h-6 text-yellow-400" />
                </div>
                <h1 className="text-2xl font-bold">Invite Link Generated</h1>
              </div>
              <p className="text-gray-400 mb-2">This link is a one-time use invite.</p>
              <p className="text-green-400 mb-4 text-sm">✓ Copied to clipboard</p>
              
              <div className="mb-4">
                <p className="text-sm text-gray-500 mb-2">Invite Link:</p>
                <div className="p-4 bg-gray-800/50 border border-gray-700 rounded-xl overflow-x-auto">
                  <p className="text-sm text-blue-400 break-all">{invite.inviteLink}</p>
                </div>
              </div>
              
              <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                <p className="text-sm text-gray-400">
                  <span className="font-semibold text-yellow-400">Expires:</span> {formatDate(invite.expiresAt)}
                </p>
              </div>
              
              <button 
                onClick={handleGenerateInviteClick} 
                className="w-full bg-gray-800/50 hover:bg-gray-800 border border-gray-800 h-12 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
    )
}

export default Management