const mongoose = require('mongoose');

const eventSchema=mongoose.Schema({
  ename:{
    type:String,
    required:true
  },
  oranizer:{
    type:String,
    required:true
  },
  Date:{
    type:Number,
    required:true
  },
  Venue:{
    type:String,
    required:true
  },
  RegFee:{
     type:Number,
    required:true
  }
},{timeStamp:true})

const eventModel=mongoose.model("event",eventSchema);

module.exports=eventModel