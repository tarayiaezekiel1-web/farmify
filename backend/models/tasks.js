import mongoose from "mongoose";

const taskSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        default:"",
    },
    assignedTo:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    block:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Block"
    },
    status:{
        type:String,
        enum:["pending","in-progress","completd"],
        default:"pending"
    },
    startDate:{
        type:Date,
    },
    dueDate:{
        type:Date
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }

},{timestamps:true})

const Task= mongoose.model("Task",taskSchema)

export default Task