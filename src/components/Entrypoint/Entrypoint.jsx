import { useNavigate } from "react-router-dom";

const Entrypoint = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-600 via-purple-600 to-fuchsia-600 px-4">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-10 text-center">
        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Campaign Management Platform
        </h1>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-10">
          A modern dashboard to manage influencer campaigns, track performance,
          and control your marketing workflow — all in one powerful platform.
        </p>

        {/* CTA Button */}
        <button
          onClick={() => navigate("/login")}
          className="w-full py-4 rounded-xl text-white font-semibold text-lg
                     bg-linear-to-r from-indigo-600 to-purple-600
                     hover:opacity-90 transition duration-200"
        >
          Go to Login
        </button>

        {/* Footer */}
        <p className="mt-6 text-sm text-gray-400">
          Secure authentication powered by Clerk
        </p>
      </div>
    </div>
  );
};

export default Entrypoint;
