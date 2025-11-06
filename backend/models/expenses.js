import mongoose from "mongoose";

const expenseSchema= new mongoose.Schema({

    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        required:true,
    },
    category:{
        type:String,
        enum:["fertilizers","pesticides","seeds","equipment","Utilities","transport","misc"],
        required:true

    },
    block:{
        type:mongoose.Schema.ObjectId,
        ref:'Block',
        default:null
    },
    date:{
        type:Date,
        default:Date.now
    },
    notes:{
        type:String,
        default:""

    }
},{timestamps:true})

const Expense= mongoose.model("Expense",expenseSchema)

export default Expense

