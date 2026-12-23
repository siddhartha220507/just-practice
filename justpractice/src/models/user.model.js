const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({

    username:{
        type : String,
        unique : [true , "User already exists"],
        required: [ true, "User name is required" ]
    },
    email:{
        type : String,
        unique : [true , "email already exists"],
        required : [true , "Email is required"]
    },
    password:{
        type : String,
        required : [true , "password is required"],
        select : false
    },
    bio: String,
    profileImage:{
        type: String,
        default: "https://ik.imagekit.io/7iylqwako/38b45af8f71d3414b987203c2a9b1415.jpg"
    }

})
 
const userModel = mongoose.model("users",userSchema)

module.exports = userModel;