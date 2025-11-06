import Inventory from "../models/inventory.js"

export const addInventoryItem= async(req,res)=>{
    try {
        const {itemName, category,quantity,unit,blockAssigned,costPrice,notes,status}= req.body

        if(!itemName || !category || !quantity || !costPrice ){
            return res.status(400).json({
                success:false,
                message:"all the fields are required",
            })
        }

        const inventory= await Inventory.create({
            itemName,
            category,
            quantity,
            unit,
            costPrice,
            blockAssigned,
            notes,
            status

        })

        res.status(201).json({
            success:true,
            message:"item adde to the inventory successfully",
            date:inventory
        })
    } catch (error) {

        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const updateInventoryItem= async(req,res)=>{
    try {
        const {id}= req.params
        const {itemName,category,quantity,unit,blockAssigned,notes,status}= req.body

        if(!itemName || !quantity || !category){
            return res.status(400).json({
                success:false,
                message:"plaese fill this fields"
            })
        }

        const inventory= await Inventory.findByIdAndUpdate(id,{
            itemName,category,quantity,unit,blockAssigned,notes,status
        },{new:true , runValidators:true})

        res.status(200).json({
            success:true,
            message:"inventory updated successfully",
            data:inventory
        })
    } catch (error) {
        req.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message

        })
        
    }
}

export const deleteInventoryItem= async(req,res)=>{
    try {
        const {id}= req.params

        const inventory= await Inventory.findByIdAndDelete(id)

        if(!inventory){
            return res.status(404).json({
                success:false,
                message:"no inventory found",

            })
        }
        res.status(200).json({
            success:true,
            message:"inventory deleted successfully",
            
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const getAllInventory= async(req,res)=>{
    try {
        const inventory= await Inventory.find()

        res.status(200).json({
            success:true,
            message:"inventory fetched successfully",
            data:inventory
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const getInventoryById= async(req,res)=>{
    try {
        const {id}= req.params

        const inventory= await Inventory.findById(id)

        if(!inventory){
            return res.status(404).json({
                success:false,
                message:"inventory not found",

            })
        }
        res.status(200).json({
            success:true,
            message:"inventory fetched successfully",
            data:inventory
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const getInventoryByCategoryId= async(req,res)=>{
    try {
        const {id}= req.params

        const inventory= await Inventory.find({category: id})

        if(!inventory){
            return res.status(200).json({
                success:false,
                message:"failed to get inventory",

            })
        }
        res.status(200).json({
            success:true,
            message:"inventory fetched successfully",
            data : inventory
        })
    } catch (error) {
        
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
    }
}