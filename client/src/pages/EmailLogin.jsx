import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EmailLogin = () => {
  const [data, setData] = useState({
    email: "",
  });
  const [code, setCode] = useState({
    email: "",
    code: "",
  });
  const [codeReady, setCodeReady] = useState(false);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  const emailLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${API_URL}/email/request`, data);
      console.log(response.data);

      console.log("Sent");

      if (response) {
        setCodeReady(true);
        setCode({
          email: data.email,
        });
      }
    } catch (err) {
      console.error(`Failed loggin you in ${err}`);
    }
  };

  const codeLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${API_URL}/email/verify`, code, {
        withCredentials: true,
      });
      console.log(response.data);

      if (response) {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(`Failed code login: ${err}`);
    }
  };

  return (
    <div className="bg-gray-950 min-h-screen text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="flex items-center justify-center min-h-screen relative z-10 px-8">
        <div className="w-full max-w-md">
          <div className="bg-gray-900/90 backdrop-blur-xl border border-gray-800 p-8 rounded-3xl shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-2">Email Login</h1>
              <p className="text-gray-500">
                {codeReady
                  ? "Enter the code your family admin sent you"
                  : "Sign in to your existing family"}
              </p>
            </div>

            <form onSubmit={emailLogin} className="space-y-4">
              <input
                type="text"
                placeholder="Enter your email"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                required
                disabled={codeReady}
                className="w-full h-14 px-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all disabled:opacity-50"
              />
              {!codeReady && (
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all h-14 rounded-xl font-medium shadow-lg shadow-purple-500/20 cursor-pointer"
                >
                  Request Access
                </button>
              )}
            </form>

            {codeReady && (
              <form onSubmit={codeLogin} className="space-y-4 mt-4">
                <input
                  type="text"
                  value={code.code}
                  onChange={(e) => setCode({ ...code, code: e.target.value })}
                  placeholder="Enter code"
                  required
                  className="w-full h-14 px-4 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all tracking-widest text-center text-lg"
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all h-14 rounded-xl font-medium shadow-lg shadow-purple-500/20 cursor-pointer"
                >
                  Log In
                </button>
              </form>
            )}

            <button
              onClick={() => navigate("/")}
              className="w-full mt-4 h-14 rounded-xl font-medium border border-gray-700 hover:border-gray-600 hover:bg-gray-800/50 transition-all flex items-center justify-center text-gray-300 hover:text-white"
            >
              Back
            </button>

            <div className="mt-6 pt-6 border-t border-gray-800">
              <p className="text-center text-sm text-gray-500">
                We use cookies to keep you logged in and provide the best
                experience.
              </p>
            </div>
          </div>

          <p className="text-center text-gray-600 text-sm mt-6">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailLogin;
