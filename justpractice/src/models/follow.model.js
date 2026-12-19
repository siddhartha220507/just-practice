const mongoose = require("mongoose")

const followSchema = new mongoose.Schema({
    follower: {
        type: String,
        required: [ true, "follower username is required for creating a follow" ]
    },
    followee: {
        type: String,
        required: [ true, "followee username is required for creating a follow" ]
    }
},
{
    timestamps: true
}
)
followSchema.index({ follower: 1, followee: 1 }, { unique: true });

const followModel = mongoose.model("follows", followSchema)

module.exports = followModel