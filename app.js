const express = require('express');
const session = require('express-session');
const { connectDB } = require('./db');
const router = require('./routes/userRoute');

const app=express();
connectDB()

app.set("view engine","ejs")
app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(session({
  secret:"test",
  resave:false,
  saveUninitialized:false
}))

app.use('/',router)

app.listen(4000,()=>{
  console.log("Bhagg rha hai");
})
