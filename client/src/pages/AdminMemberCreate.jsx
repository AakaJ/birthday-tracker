import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";
import { UserPlus, User, Calendar, Mail, ArrowLeft, AlertCircle, Layers, BookOpen } from 'lucide-react';
import { useFamily } from "../hooks/useFamily.js";

const AdminMemberCreate = () => {
    const navigate = useNavigate();
    const [data, setData] = useState({
        name: "",
        birthday: "",
        email: "",
        subFamilyId: null,
        bio: "",
    })
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);
    const [subFamilies, setSubFamilies] = useState([]);
    const [subFamLoading, setSubFamLoading] = useState(true);
    const API_URL = import.meta.env.VITE_API_URL;
    const { user } = useAuth();
    const { family, loading: famLoading } = useFamily();

    const fetchSubFamilies = async () => {
      try {
        const response = await axios.get(`${API_URL}/family/sub-families`, {
          withCredentials: true,
        })
        console.log(response.data);
        setSubFamilies(response.data.subFamilies);
      } catch (err) {
        console.error(`Failed fetching sub families: ${err}`);
      } finally {
        setSubFamLoading(false);
      }
    }

    useEffect(() => {
      fetchSubFamilies();
    }, [])

    const createMember = async (e) => {
        e.preventDefault();
        setLoading(true);
        setFailed(false);

        if (data.subFamilyId === "") {
          setData(prevData => ({...prevData, subFamilyId: null}));
        }

        try{
            await axios.post(`${API_URL}/family/admin/create/${user.family_id}`, data, {
                withCredentials: true
            })
        } catch (err) {
            console.error(`Failed creating member: ${err}`);
            setFailed(true);
        } finally {
            setLoading(false);
            if (!failed) {
                navigate("/dashboard");
            }
        }
    }
  
    return (
        <div className="flex bg-gray-950 min-h-screen text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <Navbar />
      <div className="relative flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/20">
              <UserPlus className="w-8 h-8" />
            </div>
            <h1 className="text-4xl font-bold mb-2">Add Family Member</h1>
            <p className="text-gray-500">Enter the details of the new family member</p>
          </div>

          {/* Form */}
          <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl">
            <div className="space-y-5">
              {/* Name Input */}
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name
                </label>
                <input 
                  type="text" 
                  value={data.name} 
                  onChange={(e) => setData({...data, name: e.target.value})} 
                  placeholder="Enter full name" 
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
                  value={data.email} 
                  onChange={(e) => setData({...data, email: e.target.value})} 
                  placeholder="email@example.com" 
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
                  value={data.bio} 
                  onChange={(e) => setData({...data, bio: e.target.value})} 
                  placeholder="Write something about the person" 
                  className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-gray-600"
                />
              </div>
              {/*Sub familiy choices*/}
              <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    Parent Sub-Family (Optional)
                  </label>
                  {!famLoading && subFamilies.length <= 0 ? (
                    <div className="bg-gray-800/50 border border-gray-700 p-4 rounded-xl text-gray-500 text-sm">
                      No sub-families available to choose from
                    </div>
                  ) : (
                    !famLoading &&
                      <select
                        onChange={(e) => setData({ ...data, subFamilyId: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all cursor-pointer"
                      >
                        <option value="">None</option>
                        {!subFamLoading && (
                          subFamilies.map((subFamily) => (
                            <option value={subFamily._id} key={subFamily._id}>{subFamily.name}</option>
                          ))
                        )}
                      </select>
                  )}
                </div>
              </div>
            </div>

            {/* Error Message */}
            {failed && (
              <div className="mt-5 p-4 bg-red-900/20 border border-red-500/50 rounded-xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <p className="text-red-400 text-sm">Failed to create member. Please try again.</p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-3 mt-8">
              <button 
                onClick={createMember}
                disabled={loading || !data.name || !data.birthday || !data.email}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed transition-all h-12 rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
              >
                <UserPlus className="w-5 h-5" />
                {loading ? "Creating..." : "Create Member"}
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
      </div>
    )
}

export default AdminMemberCreate