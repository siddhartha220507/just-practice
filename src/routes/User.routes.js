const {followUserController} = require("../controllers/user.controller")
const {unfollowUserController} = require("../controllers/user.controller")
const identifyUser = require("../middlewares/auth.middleware")
const express = require("express")
const userRouter = express.Router()

userRouter.post("/follow/:username", identifyUser, followUserController)
userRouter.post("/unfollow/:username", identifyUser, unfollowUserController)


module.exports = userRouter