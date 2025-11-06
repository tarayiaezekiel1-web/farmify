import Task from "../models/tasks.js"

export const addTask= async(req,res)=>{
    try {
        const {title,description,assignedTo,block,status,startDate,dueDate}= req.body

        if(!title ){
            return res.status(400).json({
                success:false,
                message:"all the fields are required",

            })
        }
        const task= await Task.create({
            title,
            description,
            assignedTo,
            status,
            block,
            startDate,
            dueDate,
            createdBy:req.user._id
        })

        res.status(201).json({
            success:true,
            message:'task created successfully',
            data:task
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'internal server error',
            error:error.message
        })
        
    }
}
export const updateTask= async(req,res)=>{
    try {
        const {title,description,assignedTo,status,block,startDate,dueDate}=req.body
        const {id}= req.params

        if(!title || !assignedTo ||!block){
            return res.status(400).json({
                success:false,
                message:"all the fields are required",
                
            })
        }

        const task= await Task.findByIdAndUpdate(id,{
            title,description,assignedTo,block,startDate,status,dueDate
        },{
            new:true,runValidators:true
        })
        res.status(200).json({
            success:true,
            message:"task updated successfully",
            data:task
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
    }
}
export const deleteTask= async(req,res)=>{
    try {
        const {id}=req.params

        const task= await Task.findByIdAndDelete(id)

        if(!task ){
            return res.status(404).json({
                success:false,
                message:"task not found",
            })
        }
        res.status(200).json({
            success:true,
            message:"task deleted successfully",
            
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
    }
}

export const getAllTasks= async(req,res)=>{
    try {
       

        const tasks= await Task.find()

        if(!tasks){
            return res.status(404).json({
                success:false,
                message:"no task found",

            })

        }

        res.status(200).json({
            success:true,
            message:"tasks fetched successfully",
            data:tasks
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
    }
}
export const getTaskById= async (req,res)=>{
    try {
        const {id}= req.params

        const task= await Task.findById(id)

        if(!task){
            return res.status(404).json({
                success:false,
                message:"no task found"
            })
        }
        res.status(200).json({
            success:true,
            message:"task fetched successfully",
            data:task
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
    }
}