const express = require('express');
const { regForm, register, loginForm, login, dashboard, logout } = require('../controllers/userController');

const router=express.Router()

router.get("/",regForm)
router.post("/register",register)

router.get("/login",loginForm)
router.post("/login",login)

router.get("/dashboard",dashboard)
router.get("/logout",logout)

module.exports=router