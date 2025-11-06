import mongoose from "mongoose";

const cropsSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    quantity:{
        type:String,
        required:true,
    },
    price:{
        type:String,
        required:true,
    },
    image:{
        type:String,

    },
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},{timestamps:true})


const Crop= mongoose.model("Crop",cropsSchema)

export default Crop