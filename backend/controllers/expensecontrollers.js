import { trusted } from "mongoose"
import Expense from "../models/expenses.js"

export const addExpense= async(req,res)=>{
    try {
        const {title,amount,category,notes}= req.body

        if(!amount || !category || !title){
            return res.status(400).json({
                success:false,
                message:"all the fields are required"
            })
        }

        const expense= await Expense.create({
            title,
            amount,
            category,
            notes

        })

        await expense.save()

        res.status(201).json({
            success:true,
            message:"expense added successfully",
            data:expense
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const getAllExpenses = async(req,res)=>{
    try {
        const expenses = await Expense.find().sort({createdAt:-1})

        if(expenses.length===0){
            return res.status(404).json({
                success:false,
                message:"no expenses found",
            
            })
        }

        res.status(200).json({
            success:true,
            message:"expenses fetched successfully",
            data:expenses

        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}

export const getExpenseById= async(req,res)=>{
    try {
        const {id}= req.params

        const expense= await Expense.findById(id)

        if(!expense){
            return res.status(404).json({
                success:false,
                message:"record not found"
            })
        }
        res.status(200).json({
            success:true,
            message:"expense fetched successfully",
            data:expense
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}
export const updateExpense= async(req,res)=>{
    try {
        const {id}= req.params
        const {title,category,amount,notes}= req.body

        const expense= await Expense.findByIdAndUpdate(id,{
            title,category,amount,notes
        },{
            new:true, runValidators:true
        })
        if(!expense){
            return res.status(404).json({
                success:false,
                message:"no expense found"
            })
        }

        res.status(200).json({
            success:true,
            message:"expense updated successfully",
            data:expense
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })

        
    }
}

export const deleteExpense= async(req,res)=>{
    try {
        const {id}= req.params

        
        const expense= await Expense.findByIdAndDelete(id)

        if(!expense){
            return res.status(400).json({
                success:false,
                message:"please enter the expense you want to delete"
            })
        }

        res.status(200).json({
            success:true,
            message:"expense deleted successfully"
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internl server error",
            error:error.message
        })
        
    }
}