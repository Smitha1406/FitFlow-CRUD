import React, { useState, useEffect } from "react";

export default function WorkoutForm({ onSave, editing, initial = null, onCancel }) {
  const [title, setTitle] = useState("");
  const [repetitions, setRepetitions] = useState(0);
  const [loadKg, setLoadKg] = useState(0);

  useEffect(() => {
    if (editing && initial) {
      setTitle(initial.title || "");
      setRepetitions(initial.repetitions || 0);
      setLoadKg(initial.load_kg || 0);
    } else {
      setTitle("");
      setRepetitions(0);
      setLoadKg(0);
    }
  }, [editing, initial]);

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Please enter a title");
    onSave({ title: title.trim(), repetitions: Number(repetitions), load_kg: Number(loadKg) });
  };

  return (
    <form onSubmit={submit} className="bg-white p-6 rounded-lg shadow-md w-full max-w-xl">
      <div className="mb-4">
        <label className="block mb-1 font-medium">Workout Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded px-3 py-2"
          placeholder="e.g. Pushups"
        />
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block mb-1 font-medium">Repetitions</label>
          <input
            type="number"
            value={repetitions}
            onChange={(e) => setRepetitions(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Load (kg)</label>
          <input
            type="number"
            value={loadKg}
            onChange={(e) => setLoadKg(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="py-2 px-5 rounded-full font-semibold"
          style={{ background: "linear-gradient(90deg,#37d39a 0%, #3ea3f7 100%)", color: "#fff" }}
        >
          {editing ? "Update" : "Add Workout"}
        </button>

        {editing && (
          <button type="button" className="px-4 py-2 rounded-full border" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
