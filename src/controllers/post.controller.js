const postModel = require("../models/post.model")
const imageKit = require("@imageKit/nodejs");
const { toFile } = require("@imagekit/nodejs")

const imagekit = new imageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: "https://ik.imagekit.io/singhsiddhartha953"
})

async function createPostController(req, res) {
    
    console.log(req.file , req.body);

    

}