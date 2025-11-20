import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-black shadow-lg border-b border-gray-700/40 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight bg-clip-text text-transparent 
                     bg-gradient-to-r from-purple-400 to-blue-400 hover:opacity-90 transition"
        >
          ScalableApp
        </Link>

        <div className="flex items-center gap-6">
          {token ? (
            <>
              {/* Profile */}
              <Link
                to="/profile"
                className="text-gray-300 font-medium hover:text-purple-300 transition"
              >
                Profile
              </Link>

              {/* Logout Button */}
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  navigate("/auth");
                }}
                className="px-5 py-2 font-medium rounded-xl 
                           bg-gradient-to-r from-red-500 to-red-600
                           text-white shadow-md shadow-red-900/30
                           hover:from-red-400 hover:to-red-500
                           active:scale-95 transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="px-5 py-2 rounded-xl font-medium
                         bg-gradient-to-r from-blue-600 to-blue-700 
                         text-white shadow-md shadow-blue-900/30
                         hover:from-blue-500 hover:to-blue-600
                         active:scale-95 transition-all"
            >
              Login / Signup
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
