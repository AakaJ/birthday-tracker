import { useFamily } from "../hooks/useFamily";
import { useAuth } from "../hooks/useAuth";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { BarLoader } from "react-spinners";
import axios from "axios";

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
            const response = await axios.delete(`${API_URL}/family/delete/${family._id}`, {
                withCredentials: true
            });
            console.log(response.data);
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
                console.log(response.data);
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
            console.log(response.data);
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
        <div className="flex bg-gray-800 text-white">
            <Navbar />
            <div className="min-h-dvh w-full relative">
                {loading ? 
                    <BarLoader width={100} color="#fff" />
                    :
                    !family ?
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className="border border-gray-500 p-2.5 rounded-xl">
                                <h1 className="text-xl">No family found.</h1>
                                <p>Create one!</p>
                                <button onClick={() => navigate("/create")} className="w-50 h-12.5 bg-blue-500/10 hover:bg-blue-500/20 rounded-xl border-blue-500 border transition-all cursor-pointer">Create</button>
                            </div>
                        </div>
                        :
                        <div className="flex gap-2.5 p-2.5">
                            <button onClick={handleDeleteClick} className="bg-red-500/10 hover:bg-red-500/20 w-50 h-12.5 rounded-xl border-red-500 border transition-all cursor-pointer">Delete Current Family</button>
                            <button onClick={() => navigate("/admin/member/create")} className="bg-blue-500/10 hover:bg-blue-500/20 transition-all w-50 h-12.5 rounded-xl border border-blue-500 cursor-pointer">Add Members</button>
                            <button onClick={handleRemoveMemberClick} className="bg-red-500/10 hover:bg-red-500/20 transition-all w-50 h-12.5 rounded-xl border border-red-500 cursor-pointer">Remove Members</button>
                            <button onClick={handleGenerateInviteClick} className="bg-yellow-500/10 hover:bg-yellow-500/20 transition-all w-50 h-12.5 rounded-xl border border-yellow-500 cursor-pointer">Generate Invite</button>
                        </div>
                }
                {removeMemberClick && !loading && family.members.length !== 0 && family?.members &&
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="border border-gray-500 bg-gray-900 p-6 rounded-xl max-w-md w-full flex flex-col max-h-100">
                            <h1 className="text-2xl mb-4">Remove members:</h1>
                            <div className="flex flex-col gap-2 mb-4 overflow-y-auto scrollbar-hide">
                                {family.members.map((member) => (
                                    <div className="flex justify-between items-center" key={member._id}>
                                        <h1 className="text-xl">{member.name}</h1>
                                        <button onClick={() => removeMember(member._id)} className="bg-red-500/10 hover:bg-red-500/20 rounded-xl p-2.5 border border-red-500 transition-all cursor-pointer">Remove</button>
                                    </div>
                                ))}
                            </div>
                            <button onClick={handleRemoveMemberClick} className="self-end text-gray-400 mt-auto cursor-pointer">Back</button>
                        </div>
                    </div>
                }
                {deleteClick &&
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="border border-gray-500 bg-gray-900 p-6 rounded-xl max-w-md">
                            <h1 className="text-xl mb-2">Are you sure you want to delete this family?</h1>
                            <p className="mb-4">This decision is permanent!</p>
                            <div className="flex gap-3">
                                <button onClick={deleteFamily} className="flex-1 h-12 bg-red-500/10 hover:bg-red-500/20 transition-all cursor-pointer border border-red-500 rounded-xl">Delete</button>
                                <button onClick={handleDeleteClick} className="flex-1 h-12 bg-blue-500/10 hover:bg-blue-500/20 transition-all cursor-pointer border border-blue-500 rounded-xl">Back</button>
                            </div>
                        </div>
                    </div>
                }
                {generateInviteClick &&
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                        <div className="border border-gray-500 bg-gray-900 p-6 rounded-xl max-w-md">
                            <h1>Generated Invite Link</h1>
                            <p>This link is a one-time use invite.</p>
                            <p>It has been copied to your clipboard.</p>
                            <p>Invite Link:</p>
                            <div className="p-2.5 border border-gray-500 rounded-xl overflow-x-auto scrollbar-hide mb-2.5">
                                <p>{invite.inviteLink}</p>
                            </div>
                            <p>Expires At: {formatDate(invite.expiresAt)}</p>
                            <button onClick={handleGenerateInviteClick} className="border border-red-500 bg-red-500/10 hover:bg-red-500/20 rounded-xl p-2.5 w-50 cursor-pointer">Back</button>
                        </div>
                    </div>
                }
                {failed && <p>Failed loading family</p>}
            </div>
        </div>
    )
}

export default Management