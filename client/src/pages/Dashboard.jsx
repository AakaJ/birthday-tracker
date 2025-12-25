import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { BarLoader } from "react-spinners";
import Navbar from "../components/Navbar.jsx";
import { useFamily } from "../hooks/useFamily.js";
import { useState, useEffect } from "react";

const Dashboard = () => {
  const { user, loading } = useAuth();
  const { family, loading: famLoading } = useFamily();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${FRONTEND_URL}/invite/${family._id}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <div className="text-white bg-gray-800 min-h-dvh flex">
      <Navbar />
      {loading ? (
        <BarLoader width={100} color="#fff" />
      ) 
      : 
      !family ?
      <div>
        <p>No family. Create one at family management</p>
      </div>
      :
      !famLoading && family.members.length === 0 ? (
        <div>
          <p>Add members to display the dashboard</p>
          <button>Add member</button>
          <div>
            <p>Or send a creation link to the person</p>
            <button onClick={handleCopy}>{copied ? "Copied" : "Copy"}</button>
          </div>
        </div>
      ) : (
        <div>
          <p>Dashboard</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
