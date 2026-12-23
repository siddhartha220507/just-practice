const express = require("express")
const postRouter = express.Router()
const postController = require("../controllers/post.controller")
const multer = require("multer")
const upload = multer({ storage: multer.memoryStorage() })
const identifyUser = require("../middlewares/auth.middleware")

postRouter.post("/", upload.single("image"), identifyUser, postController.createPostController)
postRouter.get("/", identifyUser, postController.getPostsController)
postRouter.get("/feed", identifyUser, postController.getFeedController)
postRouter.get("/:id", identifyUser, postController.getPostsDetailsController)
postRouter.post("/like/:postId", identifyUser, postController.createLikeController)




module.exports = postRouter;