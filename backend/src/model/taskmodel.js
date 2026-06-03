const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  firstName: String,
   phone:{
    type:String,
    required:[true," mobile  is required field "]
  },
  notes: String,
  assignedAgent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Agent"
  }
});

module.exports = mongoose.model("Task", taskSchema);