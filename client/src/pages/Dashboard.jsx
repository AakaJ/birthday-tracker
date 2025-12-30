import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { BarLoader } from "react-spinners";
import Navbar from "../components/Navbar.jsx";
import { useFamily } from "../hooks/useFamily.js";
import { useState, useEffect } from "react";
import { formatDate } from "../hooks/useFormatDate.js";
import { useBirthdays } from "../hooks/useBirthdays.js";

const Dashboard = () => {
  document.title = "Fambir | Dashboard"
  const { user, loading: userLoading } = useAuth();
  const { family, loading: famLoading } = useFamily();
  const { today, nextWeek, loading: birthdayLoading } = useBirthdays();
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
      <div className="relative w-full min-h-dvh">
        {famLoading ? (
          <BarLoader width={100} color="#fff" />
        ) 
        : 
        !userLoading && !family ?
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div>
            <p>No family. Create one at <a href="/management" className="underline">Family Management</a></p>
          </div>
        </div>
        :
        !userLoading && !famLoading && family.members.length === 0 || !family.members ? (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="border border-gray-500 p-2.5 rounded-xl bg-gray-900 shadow-2xl">
              <p className="text-xl">Add members to display the dashboard</p>
              <button onClick={() => navigate("/admin/member/create")} className="border border-blue-500 bg-blue-500/10 hover:bg-blue-500/20 transition-all w-90 h-12.5 rounded-xl cursor-pointer mt-1.25">Add member</button>
              <div>
                <p>Or send a creation link to the person</p>
                <button onClick={handleCopy} className="w-90 h-12.5 bg-yellow-500/10 hover:bg-yellow-500/20 rounded-xl border border-yellow-500 transition-all cursor-pointer mt-1.25">{copied ? "Copied" : "Copy"}</button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-5">
            <h1 className="text-xl">Family</h1>
            <h1 className="text-4xl">{family.family_name}</h1>
            <p>Origin: {family.origin}</p>
            <div>
              <h2 className="text-2xl">Members:</h2>
              <div className="flex gap-2.5 overflow-x-auto w-full p-2.5 scrollbar-hide">
                {family.members.map((member) => (
                  <div key={member._id} className="border border-gray-500 p-2.5 rounded-xl max-w-50 min-w-50">
                    <h1 className="text-2xl">{member.name}</h1>
                    <p>Date of Birth: {formatDate(member.birthday)}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h1 className="text-3xl mb-2.5">Birthdays Today:</h1>
              <div className="flex flex-wrap gap-2.5">
                {birthdayLoading ?
                  <BarLoader width={100} color="#fff" />
                  :
                  !birthdayLoading && today.length === 0 || !today ?
                    <p>No birthdays today. Check back soon!</p>
                    :
                    today.map((birthday, i) => (
                      <div key={i} className="border border-gray-500 w-50 rounded-xl p-2.5">
                        <h1 className="text-2xl">{birthday.name}</h1>
                        <p>{formatDate(birthday.birthday)}</p>
                      </div>
                    ))
                }
              </div>
              <h1 className="text-2xl mt-5 mb-2.5">Birthdays This Week:</h1>
              <div className="flex flex-wrap gap-2.5">
                {birthdayLoading ?
                  <BarLoader width={100} color="#fff" />
                  :
                  !birthdayLoading && nextWeek.length === 0 || !nextWeek ?
                    <p>No birthdays next week. Check back later!</p>
                    :
                    nextWeek.map((birthday, i) => (
                      <div className="border border-gray-500 w-50 rounded-xl p-2.5" key={i}>
                        <h1 className="text-2xl">{birthday.name}</h1>
                        <h1>{formatDate(birthday.birthday)}</h1>
                      </div>
                    ))
                }
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
