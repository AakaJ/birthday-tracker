import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const MemberCreate = () => {
  const [data, setData] = useState({
    name: "",
    birthday: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL;
  const { familyId } = useParams();
  const navigate = useNavigate();

  const addMember = async (e) => {
    e.preventDefault();
    setLoading(true);
    try{
      const response = await axios.post(`${API_URL}/family/invite/${familyId}`, data)
      console.log(response.data);
      navigate("/dashboard");
    } catch (err) {
      console.error(`Failed to add member: ${err}`);
      setFailed(true);
    }
  }
  
  return (
    <div className="bg-gray-800 min-h-dvh text-white">
      <div>
        <form onSubmit={addMember}>
          <input type="text" placeholder="Name" value={data.name} onChange={(e) => setData({...data, name: e.target.value})} required />
          <input type="date" placeholder="Date of Birth" value={data.birthday} onChange={(e) => setData({...data, birthday: e.target.value})} required />
          <input type="email" placeholder="Email" value={data.email} onChange={(e) => setData({...data, email: e.target.value})} required />
          <button type="submit">{loading ? "Creating" : "Create"}</button>
          <button type="button">Back</button>
          {failed && <p>Failed creating member</p>}
        </form>
      </div>
    </div>
  )
}

export default MemberCreate