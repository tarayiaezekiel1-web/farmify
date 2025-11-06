import Block from "../models/blocks.js"

export const getAllBlocks= async(req,res)=>{
    try {
        const blocks= await Block.find()

        res.status(200).json({
            success:true,
            data: blocks
            
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"server error",
            error:error.message
        })
        
    }
}

export const addBlock= async(req,res)=>{
    try {
        const {blockNumber,size,crop,variety,plantingDate,harvestDate,status,cropNumber,notes, supervisor}= req.body

        if(!blockNumber||!size||!cropNumber||!crop||!variety){
            return res.status(400).json({
                success:false,
                message:"all the fields are required"
            })
        }

        const newblock= await Block.create({
            blockNumber,
            size,
            crop,
            cropNumber,
            variety,
            plantingDate,
            harvestDate,
            status,
            notes,
            supervisor
        })
        await newblock.save()

        res.status(201).json({
            success:true,
            data:newblock
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"server error",
            error:error.message
        })
        
    }
}

export const deleteBlock = async(req,res)=>{
    try {
        const {blockId}= req.params

        const block= await Block.findByIdAndDelete(blockId)

        if(!block){
            return res.status(404).json({
                success:false,
                message:"there is no such block with this id"
            })
        }
        res.status(200).json({
            success:true,
            message:"block deleted successfully"
        })
    } catch (error) {
       
        res.status(500).json({
            success:false,
            message:"server error",
            error:error.message
        })
        
    }
}

export const updateBlock= async(req,res)=>{
    try {
        const {blockId}= req.params
        const {blockNumber,size,crop,variety,plantingDate,harvestDate,status}= req.body

        const block= await Block.findByIdAndUpdate(blockId,{
            blockNumber,
            size,
            crop,
            variety,
            plantingDate,
            harvestDate,
            status
        },{
            new:true, runValidators:true
        })

        if(!block){
            return res.status(404).json({
                success:false,
                message:"there is no such bock found"
            })
        }
        res.status(200).json({
            success:true,
            data:block
        })
    } catch (error) {
        res.status(500).json({
            success:true,
            message:"server error",
            error: error.message
        })
        
    }
}