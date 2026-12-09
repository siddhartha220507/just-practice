const postModel = require("../models/post.model")
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken")

const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: "https://ik.imagekit.io/singhsiddhartha953"
})

async function createPostController(req, res) {
    console.log(req.body, req.file)

    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Token not provided, Unauthorized access"
        })
    }

    let decoded = null

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.status(401).json({
            message: "user not authorized"
        })
    }


    console.log(decoded)

    const file = await imagekit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), 'file'),
        fileName: "Test",
        folder: "cohort-2-insta-clone-posts"
    })

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: file.url,
        user: decoded.id
    })

    res.status(201).json({
        message: "Post created successfully.",
        post
    })
}

async function getPostsController(req, res) {
    const token = req.cookies.token

    if (!token){
        return res.status(401).json({
            message: "token not found"
        })
    }

    let decoded = null;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    }
    catch(err) {
        return res.status(401).json({
            message: "user not authorized"
        })
    }

    const userId = decoded.id

    const posts = await postModel.find({ user: userId })
    res.status(200).json({
        message: "Posts fetched successfully",
        posts
    })
}

const getPostsDetailsController = async (req, res) => {
    const token = req.cookies.token

    if (!token){
        return res.status(401).json({
            message: "token not found"
        })
    }

    let decoded = null;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    }
    catch(err) {
        return res.status(401).json({
            message: "user not authorized"
        })
    }
    const userId = decoded.id
    const postId = req.params.id

    const post = await postModel.findById(postId)
    if(!post) {
        return res.status(404).json({
            message: "Post not found"
        })
    }
    const isValidUser = post.user.toString() === userId
    if(!isValidUser) {
        return res.status(403).json({
            message: "You are not authorized to view this post"
        })
    }

    res.status(200).json({
        message: "Post fetched successfully",
        post
    })
}

module.exports = { createPostController, getPostsController, getPostsDetailsController };