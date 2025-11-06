
import Revenue from "../models/revenue.js"

export const addSales= async(req,res)=>{
    try {
        const {title,amount,quantity,category,notes}= req.body

        if(!title || !amount || !quantity || !category){
            return res.status(400).json({
                success:false,
                message:"all the fields are required",

            })
        }
        const revenue = await Revenue.create({
            amount,
            title,
            quantity,
            category,
            notes,
        })

        res.status(201).json({
            success:true,
            message:"revenue added successfully",
            data:revenue
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const getAllSales= async(req,res)=>{
    try {
        const sales= await Revenue.find()

        if(!sales || sales.length===0){
            return res.status(404).json({
                success:false,
                message:"sales not found",
            })
        }

        res.status(200).json({
            success:true,
            message:"revenues fetched successfully",
            data:sales
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const getSaleById= async(req,res)=>{
    try {
        const {id}= req.params

        const sales= await Revenue.findById(id)

        if(!sales){
            return res.status(404).json({
                success:false,
                message:"this sale is not found"
            })
        }

        res.status(200).json({
            success:true,
            message:"sale fetched successfully",
            data:sales
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const updateSale= async(req,res)=>{
    try {
        const {id}= req.params
        const {amount,title,notes,quantity,category}= req.body

        const sales= await Revenue.findByIdAndUpdate(id,{
            amount,title,category,notes,quantity,
        },{new:true, runValidators:true})

        if(!sales ||sales.length===0){
            return res.status(404).json({
                success:false,
                message:"no sale found"
            })
        }

        res.status(200).json({
            success:true,
            message:"sales updated successfully",
            data:sales
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const deleteSale= async(req,res)=>{
    try {
        const {id}= req.params

        const sale= await Revenue.findByIdAndDelete(id)

        if(!sale || sale.length===0){
            return res.status(404).json({
                success:false,
                message:"no sale found"
            })
        }
        res.status(200).json({
            success:false,
            message:"sale deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}