const mongoose = require("mongoose");

const agentSchema = new mongoose.Schema({

    name: {
        type: String,
        required: [true, "name is required field"]
    },

    email: {
        type: String,
        unique: true,
        required: [true, " emial is required field "]

    },

    mobile: {
        type: String,
        required: [true, " mobile  is required field "]
    },
    password: {
        type: String,
        required: [true, " password is required field "]
    }
},{
    timestamps:true
});


const agentmodel = mongoose.model("Agent", agentSchema);

module.exports = agentmodel