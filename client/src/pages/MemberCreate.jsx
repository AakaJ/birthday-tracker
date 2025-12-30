import axios from "axios";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const MemberCreate = () => {
  document.title = "Fambir | Family Invite";
  const [data, setData] = useState({
    name: "",
    birthday: "",
    email: "",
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
      console.log(response.data);
    } catch (err) {
      console.error(`Failed fetching invite info: ${err}`);
    }
  }

  const acceptInvite = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_URL}/api/invites/${token}/accept`, data);
      console.log(response.data);
      navigate("/invite/accept")
    } catch (err) {
      console.error(`Failed accepting invite: ${err}`);
    }
  }

  useEffect(() => {
    getInviteInfo();
  }, [])
  
  return (
    <div className="bg-gray-800 min-h-dvh text-white">
      <div className="flex items-center justify-center min-h-dvh">
        {!inviteData?.familyName ?
          <h1 className="text-2xl">{inviteData.error}</h1>
          :
          <form onSubmit={acceptInvite} className="border border-gray-500 flex flex-col gap-2.5 p-2.5 bg-gray-900 rounded-xl">
            <h1 className="text-2xl">Invite from family: {inviteData.familyName}</h1>
            <p>Invite expires at: {formatDate(inviteData.expiresAt)}</p>
            <input type="text" placeholder="Name" value={data.name} onChange={(e) => setData({...data, name: e.target.value})} required className="w-100 h-12.5 p-2.5 rounded-xl outline-0 bg-gray-800" />
            <input type="date" placeholder="Birthday" value={data.birthday} onChange={(e) => setData({...data, birthday: e.target.value})} required className="w-100 h-12.5 p-2.5 rounded-xl outline-0 bg-gray-800" />
            <input type="email" placeholder="Email" value={data.email} onChange={(e) => setData({...data, email: e.target.value})} required className="w-100 h-12.5 p-2.5 rounded-xl outline-0 bg-gray-800" />
            <div className="flex gap-2.5">
              <button type="submit" className="flex-1 bg-blue-500/10 hover:bg-blue-500/20 transition-all rounded-xl h-12.5 cursor-pointer border border-blue-500">{loading ? "Creating" : "Create"}</button>
            </div>
            {failed && <p>Failed creating member</p>}
          </form>
        }
      </div>
    </div>
  )
}

export default MemberCreate