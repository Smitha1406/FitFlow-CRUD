import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import * as api from "./services/api";

export default function App() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await api.getWorkouts();
      setWorkouts(data);
    } catch (err) {
      console.error("Failed to fetch workouts:", err);
      alert("Failed to fetch workouts. Check console.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (payload) => {
    try {
      const created = await api.createWorkout(payload);
      setWorkouts(prev => [created, ...prev]);
    } catch (err) {
      console.error("Create failed:", err);
      alert("Failed to add workout. Check console.");
    }
  };

  const handleEdit = (item) => {
    setEditing(true);
    setEditingItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdate = async (payload) => {
    try {
      const updated = await api.updateWorkout(editingItem.id, payload);
      setWorkouts(prev => prev.map(w => (w.id === updated.id ? updated : w)));
      setEditing(false);
      setEditingItem(null);
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update workout. Check console.");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this workout?")) return;
    try {
      await api.deleteWorkout(id);
      setWorkouts(prev => prev.filter(w => w.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete workout. Check console.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section id="workout-section" className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Manage Workouts</h2>

          <div className="mb-6">
            <WorkoutForm
              onSave={editing ? handleUpdate : handleCreate}
              editing={editing}
              initial={editingItem}
              onCancel={() => { setEditing(false); setEditingItem(null); }}
            />
          </div>

          <div>
            <h3 className="mb-4 font-semibold">All Workouts</h3>
            {loading ? <div>Loading...</div> : <WorkoutList items={workouts} onEdit={handleEdit} onDelete={handleDelete} />}
          </div>
        </section>
      </main>
    </div>
  );
}
