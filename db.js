const mongoose = require('mongoose');

const connectDB=()=>{
  mongoose.connect("mongodb://localhost:27017/Event")
    .then((result) => {
      console.log("connectd");
    }).catch((err) => {
      console.log(err);
    });
}

module.exports={connectDB}