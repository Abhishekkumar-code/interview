const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  email:{
    type:String,
    unique:true,
    required:[true,"this is required field "]
  },

  password:{
    type:String,
    required:[true,"passwornd is required "]
  }
});

const adminmodel  = mongoose.model("Admin", adminSchema);

module.exports = adminmodel