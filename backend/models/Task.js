const mongoose = require("mongoose");

// ---------------------------------------------------------------
// 1️⃣  Allowed activity-type values – defined **once** here
// ---------------------------------------------------------------
const ACTIVITY_TYPES = ["Dance", "Drama", "Sports", "NSS", "Music", "Other"];

/* -------------------------------------------------------------
   2️⃣  Cross-field validation helper
   – throws a custom Error with statusCode = 400 so the route can catch it
   and return HTTP 400. ------------------------------------------------------------- */
function validateTaskRules(task) {
  // category must be one of the two allowed values (enum already enforces)
  if (task.category !== "Academic" && task.category !== "Extracurricular") {
    const err = new Error("Invalid category");
    err.statusCode = 400;
    throw err;
  }

  if (task.category === "Extracurricular") {
    // --- Extracurricular specific rules ---
    if (!task.activityType) {
      const err = new Error("activityType is required for Extracurricular tasks");
      err.statusCode = 400;
      throw err;
    }
    if (!ACTIVITY_TYPES.includes(task.activityType)) {
      const err = new Error("Invalid activityType");
      err.statusCode = 400;
      throw err;
    }

    if (!task.startTime) {
      const err = new Error("startTime is required for Extracurricular tasks");
      err.statusCode = 400;
      throw err;
    }
    if (!task.endTime) {
      const err = new Error("endTime is required for Extracurricular tasks");
      err.statusCode = 400;
      throw err;
    }

    // endTime must be **later** than startTime
    if (new Date(task.endTime) <= new Date(task.startTime)) {
      const err = new Error("endTime must be later than startTime");
      err.statusCode = 400;
      throw err;
    }
  } else {
    // --- Academic tasks ---
    // If both startTime and endTime are supplied they must be in order
    if (
      task.startTime &&
      task.endTime &&
      new Date(task.endTime) <= new Date(task.startTime)
    ) {
      const err = new Error("endTime must be later than startTime");
      err.statusCode = 400;
      throw err;
    }
    // When only one of them is supplied we let it pass (optional fields)
  }
}

// -------------------------------------------------------------
// 3️⃣  Mongoose schema (new fields + unchanged fields)
// -------------------------------------------------------------
const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },

  description: { type: String },

  priority: {
    type: String,
    enum: ["Low", "Medium", "High"],
    default: "Medium"
  },

  status: {
    type: String,
    enum: ["Pending", "In Progress", "Completed"],
    default: "Pending"
  },

  dueDate: { type: Date },

  // ------------------- NEW FIELDS --------------------
  category: {
    type: String,
    enum: ["Academic", "Extracurricular"],
    required: true                     // every task must pick one kind
  },

  activityType: {
    type: String,
    enum: ACTIVITY_TYPES               // allowed values, optional for Academic
  },

  startTime: {
    type: String
  },
  endTime: {
    type: String
  }              // same as above
});

// -------------------------------------------------------------
// 4️⃣  Run the cross-field validator **before every save** (create & update)
// -------------------------------------------------------------
taskSchema.pre("save", function () {
    validateTaskRules(this);
});

// -------------------------------------------------------------
// 5️⃣  Export the model **and** the activity-type list so routes can reuse it
// -------------------------------------------------------------
const Task = mongoose.model("Task", taskSchema);
Task.ACTIVITY_TYPES = ACTIVITY_TYPES;   // attached property for reuse
module.exports = Task;