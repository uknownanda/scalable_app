import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center 
                    bg-gradient-to-br from-black via-gray-900 to-gray-800 
                    text-center px-6"
    >
      {/* Big Glowing 404 */}
      <h1
        className="text-7xl font-extrabold bg-gradient-to-r from-purple-400 to-blue-400 
                     bg-clip-text text-transparent drop-shadow-lg"
      >
        404
      </h1>

      <p className="text-gray-400 text-lg mt-3 max-w-md">
        The page you're looking for doesn’t exist or has been moved.
      </p>

      {/* Back Button */}
      <Link
        to="/"
        className="mt-8 px-6 py-3 rounded-xl font-semibold text-white
                   bg-gradient-to-r from-purple-600 to-blue-600 
                   hover:opacity-90 active:scale-95 transition-all shadow-lg 
                   shadow-purple-900/40"
      >
        Go Back Home
      </Link>

      {/* Subtle glow circle in background */}
      <div
        className="absolute w-[300px] h-[300px] rounded-full
                      bg-purple-600/20 blur-3xl -z-10"
      ></div>
    </div>
  );
}
