import mongoose from "mongoose";

const blockSchema= new mongoose.Schema({
    blockNumber:{
        type:Number,
        required:true,
        unique:true
    },
    size:{
        type:String,

    },
    crop:{
        type:String,
        required:true,
    },
    cropNumber:{
         type:Number,
         required:true
    },
    variety:{
        type:String,
        required:true,
    },
    plantingDate:{
        type:Date,
        
    },
    harvestDate:{
        type:Date,
        
    },
    status:{
        type:String,
        enum:["healthy","problem"],
        default:'healthy'
    },
    supervisor:{
        type:String,
    },
    notes:{
        type:String
    }
},{timestamps:true})


const Block= mongoose.model("Block",blockSchema)

export default Block