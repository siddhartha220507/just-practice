const express = require('express');

const authController = require('../controllers/auth.controller');

const authRouter = express.Router();

const identifyUser = require('../middlewares/auth.middleware');

authRouter.post('/register', authController.registerController)
authRouter.post("/login", authController.loginController)
authRouter.get("/getME", identifyUser, authController.getMEController)


module.exports = authRouter;