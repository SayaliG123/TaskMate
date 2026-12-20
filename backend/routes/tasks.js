const express = require("express");
const mongoose = require("mongoose");
const Task = require("../models/Task");   // <-- model now exports ACTIVITY_TYPES

// -------------------------------------------------------------
// 1️⃣  Router creation (required)
// -------------------------------------------------------------
const router = express.Router();

// -------------------------------------------------------------
// 2️⃣  Constant for the allowed activity types (re-used from model)
// -------------------------------------------------------------
const ACTIVITY_TYPES = Task.ACTIVITY_TYPES;   // ["Dance","Drama",…,"Other"]

// -------------------------------------------------------------
// 3️⃣  POST – Create a new task
// -------------------------------------------------------------
router.post("/", async (req, res) => {
  try {
    // ----- destructure with defaults --------------------------------
    const {
      title,
      description = "",
      priority = "Medium",
      status = "Pending",
      dueDate,
      category = "Academic",          // default to Academic
      activityType,
      startTime,
      endTime
    } = req.body;

    // ----- basic category validation --------------------------------
    if (!["Academic", "Extracurricular"].includes(category)) {
      return res.status(400).json({ error: "category must be Academic or Extracurricular" });
    }

    // ----- Extracurricular specific checks (before building the doc) --
    if (category === "Extracurricular") {
      if (!activityType) {
        return res.status(400).json({ error: "activityType is required for Extracurricular tasks" });
      }
      if (!ACTIVITY_TYPES.includes(activityType)) {
        return res.status(400).json({ error: "Invalid activityType" });
      }
      if (!startTime) {
        return res.status(400).json({ error: "startTime is required for Extracurricular tasks" });
      }
      if (!endTime) {
        return res.status(400).json({ error: "endTime is required for Extracurricular tasks" });
      }
      if (new Date(endTime) <= new Date(startTime)) {
        return res.status(400).json({ error: "endTime must be later than startTime" });
      }
    }

    // ----- build the task object (Mongoose will run its own validators) --
    const task = new Task({
      title,
      description,
      priority,
      status,
      dueDate,
      category,
      activityType,
      startTime,
      endTime
    });

    const savedTask = await task.save();   // triggers pre('save') validator
    res.status(201).json(savedTask);
  } catch (error) {
    // Custom validation error (statusCode = 400) → 400; Mongoose ValidationError → 400
    if (error.statusCode === 400 || error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -------------------------------------------------------------
// 4️⃣  GET – Retrieve all tasks (unchanged)
// -------------------------------------------------------------
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -------------------------------------------------------------
// 5️⃣  PUT – Update an existing task
// -------------------------------------------------------------
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // ----- validate ObjectId -----------------------------------------
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }

    // ----- fetch the existing document --------------------------------
    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    // ----- only allow fields that belong to the Task schema -----------
    const allowedFields = [
      "title",
      "description",
      "priority",
      "status",
      "dueDate",
      "category",
      "activityType",
      "startTime",
      "endTime"
    ];

    // ----- copy any supplied fields, ignoring everything else ---------
    for (const key of Object.keys(req.body)) {
      if (allowedFields.includes(key)) {
        task[key] = req.body[key];
      }
      // any other key is silently ignored (prevents mass-assignment)
    }

    // ----- save triggers the pre('save') validator (cross-field rules) --
    const savedTask = await task.save();   // may throw custom error with statusCode 400
    res.json(savedTask);
  } catch (error) {
    if (error.statusCode === 400 || error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// -------------------------------------------------------------
// 6️⃣  DELETE – Remove a task (unchanged)
// -------------------------------------------------------------
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }

    const task = await Task.findByIdAndDelete(id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(204).send();
  } catch (error) {
    if (error.statusCode === 400 || error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;