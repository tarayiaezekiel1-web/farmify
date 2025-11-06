import mongoose from "mongoose";

const revenueSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    amount:{
        type:Number,
        required:true
    },
    quantity:{
        type:Number,
        required:true,
    },
    category:{
        type:String,
        enum:["onions","dragon"],
        required:true
    },
    date:{
        type:Date,
        default:Date.now,
    },
    notes:{
        type:String,
        default:""
    },
    month:{
        type:String
    }
  
},{timestamps:true})

const Revenue= mongoose.model("Revenue",revenueSchema)

export default Revenue