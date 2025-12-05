import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export async function getWorkouts() {
  const res = await axios.get(`${API_BASE}/workouts`);
  return res.data;
}

export async function createWorkout(payload) {
  const res = await axios.post(`${API_BASE}/workouts`, payload);
  return res.data;
}

export async function updateWorkout(id, payload) {
  const res = await axios.put(`${API_BASE}/workouts/${id}`, payload);
  return res.data;
}

export async function deleteWorkout(id) {
  const res = await axios.delete(`${API_BASE}/workouts/${id}`);
  return res.data;
}
