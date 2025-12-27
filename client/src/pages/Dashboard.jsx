import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { BarLoader } from "react-spinners";
import Navbar from "../components/Navbar.jsx";
import { useFamily } from "../hooks/useFamily.js";
import { useState, useEffect } from "react";
import { formatDate } from "../hooks/useFormatDate.js";
import { useBirthdays } from "../hooks/useBirthdays.js";

const Dashboard = () => {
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
      {famLoading ? (
        <BarLoader width={100} color="#fff" />
      ) 
      : 
      !userLoading && !family ?
      <div>
        <p>No family. Create one at <a href="/management" className="underline">Family Management</a></p>
      </div>
      :
      !userLoading && !famLoading && family.members.length === 0 ? (
        <div>
          <p>Add members to display the dashboard</p>
          <button onClick={() => navigate("/admin/member/create")}>Add member</button>
          <div>
            <p>Or send a creation link to the person</p>
            <button onClick={handleCopy}>{copied ? "Copied" : "Copy"}</button>
          </div>
        </div>
      ) : (
        <div className="p-5">
          <h1 className="text-xl">Family</h1>
          <h1 className="text-4xl">{family.family_name}</h1>
          <p>Origin: {family.origin}</p>
          <div>
            <h2 className="text-2xl">Members:</h2>
            <div className="flex gap-2.5 overflow-x-scroll w-200 p-2.5 scrollbar-hide">
              {family.members.map((member) => (
                <div key={member._id} className="border border-gray-500 p-2.5 rounded-xl max-w-50 min-w-50">
                  <h1 className="text-2xl">{member.name}</h1>
                  <p>Date of Birth: {formatDate(member.birthday)}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h1 className="text-2xl mb-2.5">Birthdays Today:</h1>
            <div className="flex flex-wrap">
              {birthdayLoading ?
                <BarLoader width={100} color="#fff" />
                :
                !birthdayLoading && today.length === 0 || !today ?
                  <p>No birthdays today. Check back soon!</p>
                  :
                  today.map((birthday) => (
                    <div key={birthday.birthday} className="border border-gray-500 w-50 rounded-xl p-2.5">
                      <h1 className="text-2xl">{birthday.name}</h1>
                      <p>{formatDate(birthday.birthday)}</p>
                    </div>
                  ))
              }
            </div>
            <h1 className="text-3xl mt-5 mb-2.5">Birthdays Next Week:</h1>
            <div className="flex flex-wrap">
              {birthdayLoading ?
                <BarLoader width={100} color="#fff" />
                :
                !birthdayLoading && nextWeek.length === 0 || !nextWeek ?
                  <p>No birthdays next week. Check back later!</p>
                  :
                  nextWeek.map((birthday) => (
                    <div className="border border-gray-500 w-50 rounded-xl p-2.5">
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
  );
};

export default Dashboard;
