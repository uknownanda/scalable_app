import React, { useEffect, useState } from "react";
import api from "../api/client";
import NoteCard from "../components/NoteCard";

export default function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", tags: "" });
  const [query, setQuery] = useState("");
  const [filterPinned, setFilterPinned] = useState(null);

  async function load() {
    const q = [];
    if (query) q.push("search=" + encodeURIComponent(query));
    if (filterPinned !== null) q.push("pinned=" + filterPinned);

    const res = await api.get("/notes" + (q.length ? "?" + q.join("&") : ""));
    setNotes(res.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function createNote(e) {
    e.preventDefault();
    const payload = {
      ...form,
      tags: form.tags ? form.tags.split(",").map((s) => s.trim()) : [],
    };
    await api.post("/notes", payload);
    setForm({ title: "", content: "", tags: "" });
    load();
  }

  return (
    <div className="grid md:grid-cols-3 gap-10">
      {/* Create Note */}
      <div
        className="bg-gray-900/70 backdrop-blur-lg rounded-2xl 
                      border border-gray-700/40 shadow-xl p-8"
      >
        <h3
          className="text-2xl font-semibold bg-gradient-to-r from-purple-400 to-blue-400 
                       bg-clip-text text-transparent mb-6"
        >
          Create a Note
        </h3>

        {/* Form */}
        <form className="space-y-5" onSubmit={createNote}>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Title"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/60 text-gray-200
                       border border-gray-700 focus:border-purple-500 
                       focus:ring-2 focus:ring-purple-600 outline-none transition"
          />

          <textarea
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            placeholder="Content"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/60 text-gray-200
                       border border-gray-700 focus:border-purple-500 
                       focus:ring-2 focus:ring-purple-600 outline-none transition h-32"
          ></textarea>

          <input
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
            placeholder="Tags (comma separated)"
            className="w-full px-4 py-3 rounded-xl bg-gray-800/60 text-gray-200
                       border border-gray-700 focus:border-blue-500 
                       focus:ring-2 focus:ring-blue-600 outline-none transition"
          />

          <button
            className="w-full py-3 rounded-xl font-semibold text-white
                             bg-gradient-to-r from-green-600 to-emerald-600 
                             hover:opacity-90 active:scale-95 transition-all shadow-lg
                             shadow-emerald-900/40"
          >
            Create
          </button>
        </form>

        {/* Search */}
        <div className="mt-8">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes..."
            className="w-full px-4 py-3 rounded-xl bg-gray-800/60 text-gray-200
                       border border-gray-700 focus:border-blue-500 
                       focus:ring-2 focus:ring-blue-600 outline-none transition"
          />

          {/* Filters */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => {
                setFilterPinned(null);
                load();
              }}
              className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300 
                         border border-gray-600 hover:bg-gray-700 transition"
            >
              All
            </button>

            <button
              onClick={() => {
                setFilterPinned(true);
                load();
              }}
              className="px-4 py-2 rounded-lg bg-gray-800 text-purple-300 
                         border border-purple-600/40 hover:bg-purple-700 hover:text-white transition"
            >
              Pinned
            </button>

            <button
              onClick={() => {
                setFilterPinned(false);
                load();
              }}
              className="px-4 py-2 rounded-lg bg-gray-800 text-blue-300 
                         border border-blue-600/40 hover:bg-blue-700 hover:text-white transition"
            >
              Unpinned
            </button>

            <button
              onClick={load}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 
                         text-white shadow-md hover:opacity-90 active:scale-95 transition"
            >
              Apply
            </button>
          </div>
        </div>
      </div>

      {/* Notes List */}
      <div className="md:col-span-2">
        <h3 className="text-3xl font-semibold text-gray-200 mb-6">
          Your Notes
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onDelete={() => api.delete("/notes/" + note._id).then(load)}
              onToggle={() =>
                api
                  .put("/notes/" + note._id, { pinned: !note.pinned })
                  .then(load)
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
