import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 
                    text-gray-200"
    >
      {/* Hero Section */}
      <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 text-center">
        <h1
          className="text-5xl md:text-6xl font-extrabold 
                       bg-gradient-to-r from-purple-400 to-blue-400 
                       bg-clip-text text-transparent drop-shadow-xl"
        >
          Organize Your Notes.
          <br className="md:hidden" />
          Boost Your Productivity.
        </h1>

        <p className="text-gray-400 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">
          ScalableApp helps you capture ideas, categorize them with tags, pin
          essentials, and search your thoughts instantly. Perfect for
          developers, students, and anyone who wants a clean and fast way to
          manage their notes.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link
            to="/dashboard"
            className="px-6 py-3 rounded-xl font-semibold text-white 
                       bg-gradient-to-r from-purple-600 to-blue-600
                       hover:opacity-90 active:scale-95 transition-all shadow-lg"
          >
            Open Dashboard
          </Link>

          <Link
            to="/auth"
            className="px-6 py-3 rounded-xl font-semibold text-gray-900 
                       bg-gray-100 hover:bg-gray-200 active:scale-95 transition-all"
          >
            Get Started
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 pb-32">
        <h2
          className="text-3xl font-bold text-center mb-12 
                       bg-gradient-to-r from-purple-400 to-blue-400 
                       bg-clip-text text-transparent"
        >
          Features Built for Efficiency
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div
            className="p-6 rounded-2xl bg-gray-900/60 backdrop-blur-lg 
                          border border-gray-700/40 shadow-lg 
                          hover:shadow-purple-500/10 transition-all"
          >
            <h3 className="text-xl font-semibold mb-3 text-purple-300">
              Smart Organization
            </h3>
            <p className="text-gray-400">
              Create, edit, and categorize your notes using flexible tag groups.
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="p-6 rounded-2xl bg-gray-900/60 backdrop-blur-lg 
                          border border-gray-700/40 shadow-lg 
                          hover:shadow-purple-500/10 transition-all"
          >
            <h3 className="text-xl font-semibold mb-3 text-blue-300">
              Pin Important Notes
            </h3>
            <p className="text-gray-400">
              Pin essential notes to keep them always at the top of your
              dashboard.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="p-6 rounded-2xl bg-gray-900/60 backdrop-blur-lg 
                          border border-gray-700/40 shadow-lg 
                          hover:shadow-purple-500/10 transition-all"
          >
            <h3 className="text-xl font-semibold mb-3 text-emerald-300">
              Fast Search & Filtering
            </h3>
            <p className="text-gray-400">
              Instantly filter notes by search keywords or pinned status.
            </p>
          </div>
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute top-40 left-20 w-[400px] h-[400px] bg-purple-600/20 blur-3xl -z-10"></div>
      <div className="absolute bottom-20 right-20 w-[350px] h-[350px] bg-blue-500/20 blur-3xl -z-10"></div>
    </div>
  );
}
