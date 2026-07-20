import axios from "axios";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { useFamily } from "../hooks/useFamily.js";
import { BarLoader } from "react-spinners";
import Navbar from "../components/Navbar.jsx";
import { useNavigate } from "react-router-dom";
import { Users, Globe, CheckCircle, ArrowLeft, AlertCircle, Layers } from 'lucide-react';

const SubFamilyCreate = () => {
    const { user } = useAuth();
    const { family, loading: famLoading } = useFamily();
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);
    const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;
    const [data, setData] = useState({
        name: "",
        origin: "",
        parentSubFamilyId: null
    })

    const createSubFamily = async (e) => {
        setLoading(true);
        setFailed(false);
        e.preventDefault();

        if (data.parentSubFamilyId === "") {
            setData(prevData => ({...prevData, parentSubFamilyId: null}))
        }

        try {
            console.log(data);
            const response = await axios.post(`${API_URL}/family/create/sub-family`, data, {
                withCredentials: true,
            })
            console.log(response.data);
        } catch (err) {
            console.error(`Failed creating sub-family: ${err}`);
            setFailed(true);
        } finally {
            setLoading(false);

            if (!failed) {
                navigate("/dashboard");
            }
        }
    }

    const flattenSubFamilyTree = (subFamilies, depth = 0) => {
      return subFamilies.flatMap((sf) => [
        { _id: sf._id, name: sf.name, depth },
        ...flattenSubFamilyTree(sf.sub_family || [], depth + 1),
      ])
    }
  
    return (
        <div className="flex min-h-screen bg-gray-950 text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        {famLoading ? (
          <BarLoader width={100} color="#fff" />
        ) : !family ? (
          <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl text-center max-w-md">
            <div className="w-16 h-16 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-yellow-400" />
            </div>
            <h1 className="text-3xl font-bold mb-3">No Family Found</h1>
            <p className="text-gray-400 mb-6">Create a family before making a sub-family</p>
            <button 
              onClick={() => window.location.href = '/create'}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-12 rounded-xl font-medium"
            >
              Create Family
            </button>
          </div>
        ) : (
          <div className="w-full max-w-lg">
            {/* Header */}
            <div className="mb-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/20">
                <Layers className="w-8 h-8" />
              </div>
              <h1 className="text-4xl font-bold mb-2">Create Sub-Family</h1>
              <p className="text-gray-500">Add a new branch to your family tree</p>
            </div>

            {/* Form Card */}
            <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl">
              <div className="space-y-5">
                {/* Name Input */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Sub-Family Name
                  </label>
                  <input 
                    type="text" 
                    value={data.name} 
                    onChange={(e) => setData({...data, name: e.target.value})} 
                    placeholder="Enter sub-family name" 
                    required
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
                    onChange={(e) => setData({...data, origin: e.target.value})} 
                    placeholder="Enter origin location" 
                    required
                    className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all placeholder:text-gray-600"
                  />
                </div>

                {/* Parent Sub-Family Select */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    Parent Sub-Family (Optional)
                  </label>
                  {family.sub_family?.length === 0 ? (
                    <div className="bg-gray-800/50 border border-gray-700 p-4 rounded-xl text-gray-500 text-sm">
                      No sub-families available to choose from
                    </div>
                  ) : (
                    <select
                        onChange={(e) => setData({ ...data, subFamilyId: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl outline-none bg-gray-800/50 border border-gray-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all cursor-pointer"
                      >
                        <option value="">None</option>
                        {flattenSubFamilyTree(family.sub_family).map((subFamily) => (
                          <option key={subFamily._id} value={subFamily._id}>
                            {"— ".repeat(subFamily.depth)}
                            {subFamily.name}
                          </option>
                        ))}
                      </select>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-8">
                <button 
                  onClick={createSubFamily}
                  disabled={loading || !data.name || !data.origin}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-700 disabled:to-gray-700 disabled:cursor-not-allowed transition-all h-12 rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  {loading ? "Creating..." : "Create Sub-Family"}
                </button>
                <button 
                  onClick={() => window.history.back()}
                  className="flex-1 bg-gray-800/50 hover:bg-gray-800 transition-all h-12 rounded-xl border border-gray-800 font-medium flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
    )
}

export default SubFamilyCreate