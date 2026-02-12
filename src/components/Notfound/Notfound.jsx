import { Link } from "react-router-dom";

const Notfound = () => {

  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md w-full text-center bg-white rounded-3xl shadow-xl p-10 space-y-6">
        
        {/* Icon */}
        <div className="mx-auto w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-10 h-10 text-blue-600"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m0 3.75h.008v.008H12v-.008z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 12a8.25 8.25 0 1116.5 0 8.25 8.25 0 01-16.5 0z"
            />
          </svg>
        </div>

        {/* Text */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900">404</h1>
          <p className="text-lg font-medium text-gray-700 mt-2">
            Page not found
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Sorry, the page you’re looking for doesn’t exist or has been moved.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-3 text-white font-medium hover:opacity-90 transition"
          >
            Back to Dashboard
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-6 py-3 text-gray-700 hover:bg-gray-100 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notfound;
