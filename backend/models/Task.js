const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: String,
    description: String,
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    completed: { type: Boolean, default: false }
});

const Task = mongoose.model("Task", taskSchema);

module.exports = Task;
