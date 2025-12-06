const mongoose = require("mongoose")
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is required"]
    },
    email:{
        type: String,
        required: [true, "email is required"]
    },
    password:{
        type: String,
        required: [true, "Password is required"]
    },
    image:String


},{timestamps:true})
const User = mongoose.model("users", userSchema)
module.exports = User