const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  isCompleted: {
    // I changed the isCompleted type from string to boolean because task completion should be true/false not text
    type: Boolean,
    default: "false",
  },
});

const Task = mongoose.model("Task", taskSchema);
module.exports = Task;
