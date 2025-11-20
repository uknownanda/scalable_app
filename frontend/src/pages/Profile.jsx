import React, { useEffect, useState } from "react";
import api from "../api/client";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  async function load() {
    try {
      const res = await api.get("/users/me");
      setUser(res.data);
      setName(res.data.name);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function save(e) {
    e.preventDefault();
    setSaving(true);

    try {
      const res = await api.put("/users/me", { name });
      setUser(res.data);
      setSaving(false);
      alert("Saved");
    } catch (err) {
      console.error(err);
      setSaving(false);
      alert("Failed to save");
    }
  }

  if (!user)
    return <div className="text-gray-300 p-10 text-center">Loading...</div>;

  return (
    <div
      className="max-w-lg mx-auto p-8 mt-10
                    bg-gray-900/70 backdrop-blur-lg rounded-2xl
                    border border-gray-700/40 shadow-xl shadow-black/40"
    >
      <h3
        className="text-3xl font-bold mb-6 
                     bg-gradient-to-r from-purple-400 to-blue-400
                     bg-clip-text text-transparent"
      >
        Profile
      </h3>

      <form onSubmit={save} className="space-y-5">
        {/* Email (readonly) */}
        <div>
          <label className="text-gray-300 text-sm font-medium">Email</label>
          <div
            className="mt-1 px-4 py-3 rounded-xl bg-gray-800/60 text-gray-300
                          border border-gray-700"
          >
            {user.email}
          </div>
        </div>

        {/* Name Input */}
        <div>
          <label className="text-gray-300 text-sm font-medium">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-800/60 text-gray-200
                       border border-gray-700 focus:border-purple-500
                       focus:ring-2 focus:ring-purple-600 outline-none transition"
            placeholder="Enter your name"
          />
        </div>

        {/* Save Button */}
        <button
          disabled={saving}
          className={`w-full py-3 rounded-xl font-semibold text-white
                     bg-gradient-to-r from-purple-600 to-blue-600
                     shadow-lg shadow-purple-900/40 transition-all
                     hover:opacity-90 active:scale-95
                     ${saving ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
}
