import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("manager");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mock user (as per brief)
    const user = {
      email,
      role,
    };

    localStorage.setItem("luminalUser", JSON.stringify(user));
    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* LEFT – Brand Section */}
      <div className="hidden lg:flex flex-col justify-center px-16 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <h1 className="text-4xl font-bold mb-6">
          Luminal Campaign Manager
        </h1>
        <p className="text-white/80 text-lg leading-relaxed max-w-md">
          A centralized dashboard for agencies to track influencer campaigns,
          manage budgets, and monitor ROI with clarity and control.
        </p>
      </div>

      {/* RIGHT – Login Form */}
      <div className="flex items-center justify-center bg-gray-50 px-6">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-10">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Welcome back
          </h2>
          <p className="text-gray-500 mb-8">
            Sign in to continue to your dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@agency.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300
                           focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="manager">Agency Manager</option>
                <option value="client">Brand Client</option>
              </select>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 text-white
                         font-semibold hover:bg-blue-700 transition"
            >
              Sign in
            </button>
          </form>

          <p className="text-xs text-gray-400 mt-6 text-center">
            Mock authentication for demo purposes
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
