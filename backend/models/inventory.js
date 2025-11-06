import mongoose from "mongoose";

const inventorySchema= new mongoose.Schema({
    itemName:{
        type:String,
        required:true
    },
    category:{
        type:String,
        enum:["seeds","fertilizers","pesticides","tools","machinery","other"],
        required:true
    },
    quantity:{
        type:Number,
        required:true,
        default:0
    },
    unit:{
        type:String,
        default:"kg"
    },
    blockAssigned:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Block"
    },
    costPrice:{
        type:Number,
        default:0
    },
    notes:{
        type:String,
        default:""
    },
    status:{
        type:String,
        
        default:"available"
    }
},{timestamps:true})

const Inventory= mongoose.model("Inventory",inventorySchema)

export default Inventory