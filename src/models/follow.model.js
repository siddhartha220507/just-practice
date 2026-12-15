const mongoose = require("mongoose")

const followSchema = new mongoose.Schema({
    follower: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [ true, "follower id is required for creating a follow" ]
    },
    following: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: [ true, "following id is required for creating a follow" ]
    }
})

const followModel = mongoose.model("follows", followSchema)

module.exports = followModel