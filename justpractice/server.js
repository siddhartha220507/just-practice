require('dotenv').config()
const express = require('express')
const app = require('./src/app')
const connectToDatabase = require('./src/config/database')

connectToDatabase();

app.listen(3000, ()=> {
    console.log("server is running at 3000");
})