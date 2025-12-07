// import express,cors,dotenv into index.js
// loads .env file contents into 
require('dotenv').config()
const express = require('express')
const  cors= require('cors')
const router = require('./routes/router')

// create express server using express
const bookstoreServer = express()

// enable cors in server
bookstoreServer.use(cors())

// use json in parser in server app
bookstoreServer.use(express.json())

// use router in server app
bookstoreServer.use(router)

// create a pot for server app to view in web
const PORT = 3000

// server start to listen port for client request
bookstoreServer.listen(PORT,()=>{
    console.log("bookstore server started ...waiting for client");
    

})

bookstoreServer.get('/',(req,res)=>{
    res.status(200).send(`<h1>Bookstore server started waitin fpr client side</h1>`)
})

