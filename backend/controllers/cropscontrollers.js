import cloudinary from "../config/cloudinary.js";
import Crop from "../models/crops.js";

export const getCrops = async (req, res) => {
  try {
    const crops = await Crop.find(); // returns an array of crop documents

    res.status(200).json({
      success: true,
      crops, // just return the array of crops directly
    });

  } catch (error) {
    console.error("Error in getCrops:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const postcrops= async(req,res)=>{
    try {
        const {name,quantity,price,image}= req.body

        if(!name || !quantity ||!price ||!image){
            return res.status(400).json({
                message:"all the fields are required"
            })
        }
        //uplooad image to cloudinary
        const uploadResponse= await cloudinary.uploader.upload(image,{
            folder:"crops"
        })
        const newcrop= await Crop.create({
            name,
            quantity,
            price,
            image: uploadResponse.secure_url,
            owner:req.user._id

        })

        newcrop.save()

        res.status(201).json({
            success:true,
            newcrop
        })
    } catch (error) {
        console.log("server error",error)
        res.status(500).json({
            message:"server error"
        })
        
    }
}

export const getOnecrop= async(req,res)=>{
    try {
       

        const crop= await Crop.findById(req.params.id)

        if(!crop){
            return res.status(400).json({
                success:true,
                message:"no crop found"
            })
        }

        res.status(200).json(crop)
    } catch (error) {
        console.log("server error",error)
        res.status(400).json({
            message:"server error"
        })
        
    }
}
export const deletCrop= async(req,res)=>{
    try {
        const crop= await Crop.findByIdAndDelete(req.params.id)

        if(!crop){
            res.status(404).json({
                message:"enter the crop you want to delete",

            })
            }
            res.status(200).json({
                success:true,
                message:"deleted successfully"
            })
            

    } catch (error) {
        console.log("server error",error)
        res.status(400).json({
            success:false,
            message:"server error"
        })
        
    }
}
