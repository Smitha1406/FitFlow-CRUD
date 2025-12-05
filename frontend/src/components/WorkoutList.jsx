import React from "react";

export default function WorkoutList({ items = [], onEdit, onDelete }) {
  if (!items.length)
    return <div className="text-gray-600 py-8">No workouts yet — add one with the form above.</div>;

  return (
    <div className="space-y-4">
      {items.map((w) => (
        <div key={w.id} className="p-4 rounded-lg shadow-sm bg-white flex items-center justify-between">
          <div>
            <div className="text-lg font-semibold">{w.title}</div>
            <div className="text-sm text-gray-500">Reps: {w.repetitions} • Load: {w.load_kg} kg</div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => onEdit(w)} className="py-2 px-4 rounded-full border">Edit</button>
            <button onClick={() => onDelete(w.id)}
              className="py-2 px-4 rounded-full font-semibold"
              style={{ background: "linear-gradient(90deg,#ff8a8a 0%, #ff6b6b 100%)", color: "#fff" }}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
