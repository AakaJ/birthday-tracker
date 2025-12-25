import axios from "axios";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const MemberCreate = () => {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    dateOfBirth: ""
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
    } catch (err) {
      console.error(`Failed to add member: ${err}`);
      setFailed(true);
    }
  }
  
  return (
    <div>
      <div>
        <form onSubmit={addMember}>
          <input type="text" placeholder="First Name" value={data.firstName} onChange={(e) => setData({...data, firstName: e.target.value})} required />
          <input type="text" placeholder="Last Name" value={data.lastName} onChange={(e) => setData({...data, lastName: e.target.value})} required />
          <input type="number" placeholder="Age" value={data.age} onChange={(e) => setData({...data, age: e.target.value})} required />
          <input type="date" placeholder="Date of Birth" value={data.dateOfBirth} onChange={(e) => setData({...data, dateOfBirth: e.target.value})} required />
          <button type="submit">{loading ? "Creating" : "Create"}</button>
          <button type="button">Back</button>
          {failed && <p>Failed creating member</p>}
        </form>
      </div>
    </div>
  )
}

export default MemberCreate