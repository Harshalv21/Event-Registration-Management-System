const bcryptjs = require('bcryptjs');
const userModel = require('../model/userModel');

const regForm=(req,resp)=>{
  resp.render("register")
}

const register=async(req,resp)=>{
  try {
    const {name,email,pass}=req.body
    const password=await bcryptjs.hash(pass,10)
    await userModel.create({name,email,pass:password})
    resp.redirect("login")
  } catch (error) {
    console.log(error);
  }
}

const loginForm=(req,resp)=>{
  resp.render("login")
}

const login=async(req,resp)=>{
  try {
    const {email,pass}=req.body
    const user=await userModel.findOne()
    if (user && (await bcryptjs.compare(pass,user.pass))) {
      req.session.email=email
      resp.redirect("dashboard")
    } else {
      resp.render("login")
    }
  } catch (error) {
    console.log(error);
  }
}

const dashboard=async(req,resp)=>{
  if (req.session.email) {
    resp.render("dashboard")
  } else {
    resp.render("login")
  }
}

const logout=async(req,resp)=>{
  req.session.destroy(
    resp.redirect("login")
  )
}

module.exports={regForm,register,loginForm,login,dashboard,logout}