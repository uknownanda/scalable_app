import React from "react";

export default function NoteCard({ note, onDelete, onToggle }) {
  return (
    <div
      className="bg-gradient-to-br from-gray-900 via-gray-850 to-black 
                    p-5 rounded-2xl shadow-lg border border-gray-700/50 
                    hover:shadow-xl hover:shadow-purple-500/10 
                    transition-all duration-300"
    >
      {/* Header Row */}
      <div className="flex justify-between items-start">
        <h4 className="text-xl font-semibold text-gray-100">{note.title}</h4>

        <div className="flex items-center gap-2">
          {/* Pin / Unpin */}
          <button
            onClick={onToggle}
            className="px-3 py-1.5 text-sm rounded-lg font-medium
                       bg-gray-800 text-purple-300 border border-purple-600/40
                       hover:bg-purple-700 hover:text-white
                       active:scale-95 transition-all"
          >
            {note.pinned ? "Unpin" : "Pin"}
          </button>

          {/* Delete */}
          <button
            onClick={onDelete}
            className="px-3 py-1.5 text-sm rounded-lg font-medium
                       bg-gray-800 text-red-300 border border-red-600/40
                       hover:bg-red-600 hover:text-white
                       active:scale-95 transition-all"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Content */}
      <p className="text-gray-300 mt-4 leading-relaxed">{note.content}</p>

      {/* Tags */}
      {note.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4">
          {note.tags.map((t, i) => (
            <span
              key={i}
              className="px-2 py-1 text-xs rounded-full
                         bg-purple-900/40 text-purple-300 
                         border border-purple-600/30"
            >
              #{t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
