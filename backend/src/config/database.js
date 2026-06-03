const mongoose = require("mongoose")

async function connecttodb(){
 await mongoose.connect(process.env.MONGO_URI)
 console.log("mongo connected succesfully");

}
module.exports=connecttodb