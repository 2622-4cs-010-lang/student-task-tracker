
const express = require("express");
const router = express.Router();
const supabase = require("../db");
const { checkItem } = require("../validate");

// GET ALL TASKS
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(500).json({ message: error.message });

  res.json(data);
});

// GET ONE TASK
router.get("/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("id", req.params.id)
    .maybeSingle();

  if (error) return res.status(500).json({ message: error.message });
  if (!data) return res.status(404).json({ message: "Task not found" });

  res.json(data);
});

// CREATE TASK
router.post("/", async (req, res) => {
  const message = checkItem(req.body);
  if (message) return res.status(400).json({ message });

  const { data, error } = await supabase
    .from("tasks")
    .insert([{
      title: req.body.title.trim(),
      description: req.body.description.trim(),
      priority: req.body.priority,
      due_date: req.body.dueDate,
      status: req.body.status || "Pending"
    }])
    .select()
    .single();

  if (error) return res.status(500).json({ message: error.message });

  res.status(201).json(data);
});

// UPDATE TASK
router.patch("/:id", async (req, res) => {
  const message = checkItem(req.body, true);
  if (message) return res.status(400).json({ message });

  const changes = {};

  if (req.body.title !== undefined) changes.title = req.body.title.trim();
  if (req.body.description !== undefined) changes.description = req.body.description.trim();
  if (req.body.priority !== undefined) changes.priority = req.body.priority;
  if (req.body.dueDate !== undefined) changes.due_date = req.body.dueDate;
  if (req.body.status !== undefined) changes.status = req.body.status;

  if (Object.keys(changes).length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }

  const { data, error } = await supabase
    .from("tasks")
    .update(changes)
    .eq("id", req.params.id)
    .select()
    .maybeSingle();

  if (error) return res.status(500).json({ message: error.message });
  if (!data) return res.status(404).json({ message: "Task not found" });

  res.json(data);
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
  const { data, error } = await supabase
    .from("tasks")
    .delete()
    .eq("id", req.params.id)
    .select()
    .maybeSingle();

  if (error) return res.status(500).json({ message: error.message });
  if (!data) return res.status(404).json({ message: "Task not found" });

  res.json({ message: "Task deleted successfully", item: data });
});

module.exports = router;
