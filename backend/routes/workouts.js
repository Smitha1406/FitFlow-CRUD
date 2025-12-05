import express from "express";
import pool from "../db.js";
const router = express.Router();

/* GET all workouts */
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM workouts ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/* GET single */
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM workouts WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/* CREATE */
router.post("/", async (req, res) => {
  const { title, repetitions = 0, load_kg = 0 } = req.body;
  if (!title) return res.status(400).json({ error: "title required" });
  try {
    const [result] = await pool.query(
      "INSERT INTO workouts (title, repetitions, load_kg) VALUES (?, ?, ?)",
      [title, Number(repetitions) || 0, Number(load_kg) || 0]
    );
    const [rows] = await pool.query("SELECT * FROM workouts WHERE id = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/* UPDATE */
router.put("/:id", async (req, res) => {
  const { title, repetitions = 0, load_kg = 0 } = req.body;
  try {
    await pool.query(
      "UPDATE workouts SET title = ?, repetitions = ?, load_kg = ? WHERE id = ?",
      [title, Number(repetitions) || 0, Number(load_kg) || 0, req.params.id]
    );
    const [rows] = await pool.query("SELECT * FROM workouts WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM workouts WHERE id = ?", [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

export default router;
