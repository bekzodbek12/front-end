const {Schema, model} = require("mongoose")

const userShema = new Schema(
  {
    username:{
      type: String, required:true, unique:true, trim:true
    }, 
    password:{
      type: String, required:true
    },
    firstname:{
      type:String, default:""
    },
    lastname:{
      type:String, default:""
    },
    birthday:{
      type:String
    },
    gender:{
      type:String,enum:["male", "female"], alias:"jinsi"
    },
    address:{
      type: String,
      default:""
    },
    phone:{
      type:String,
      default:""
    }
  }
)
const User = model("user", userShema)
module.exports = { User }