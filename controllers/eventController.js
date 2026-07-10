const eventModel = require("../model/eventModel")

const displyevent=async(req,resp)=>{
  try {
    const result=await eventModel.find()
    
  } catch (error) {
    console.log(error)
  }
}
const add=(req,resp)=>{
  resp.render("add")
}

const insert=async(req,resp)=>{
  try {
    const {ename,orgainzer,Date,Venue,RegFee}=req.body
    await eventModel.create({ename,orgainzer,Date,Venue,RegFee})
    resp.redirect("displayevent")
  } catch (error) {
    console.log(error);
  }
}

const edit=(req,resp)=>{
  resp.render("edit")
}

