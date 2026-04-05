require('dotenv').config()
const express = require('express');
const app= express()
const connectDB = require('./db/db');
const controller = require('./controller/userController');
const upload = require('./diskstorage/storage');
const bodyParser = require('body-parser')
const verifyToken = require('./middleware/auth')
const port = process.env.PORT || 4000

// database call
connectDB()

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({extended : true}))

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended: true}))

//register page
app.get('/',(req,res)=>{
    res.render('form')
})

//APIs controller
app.post('/apis/register',upload.single('image'),controller.userRegister)

//varification
app.get('/varify/:id',controller.mailVarification)

//reset Password send Link
app.post('/forget-password',controller.frogetPassword)

// reset Password
app.get('/reset-password',controller.resetPassword)

//update password
app.post('/reset-password',controller.updatePassword)
app.get('/success',controller.resetSuccess)

// login page
app.get('/login',(req,res)=>{
    res.render('login')
})
//login APis
app.post('/login',controller.loginUser)

//profile
app.get('/profile',verifyToken,controller.userProfile)

// reference token
app.get('/ref-token',verifyToken,controller.referenceToken)

//logout Apis
app.get('/logout',controller.logoutUser)

app.listen(port,()=>{
    console.log(`server is running on Port ${port}`)
})