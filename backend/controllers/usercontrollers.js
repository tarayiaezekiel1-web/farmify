/*

import User from "../models/user.js";
import cloudinary from "../config/cloudinary.js";

export const updateProfile = async (req, res) => {
  try {
    const { username, email, bio, image } = req.body;
    let updatedData = { username, email, bio };

    // Handle image if provided
    if (image && image.startsWith("data:image")) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      updatedData.image = uploadResponse.secure_url;
    }

    // Update in DB
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      updatedData,
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, user: updatedUser });
  } catch (error) {
    console.error("Error in updateProfile:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
*/



/*

import cloudinary from "../config/cloudinary.js";
import User from "../models/user.js";

export const updateProfile= async(req,res)=>{
    try{
    //defines an updateProfile controller
    //runs after the protectRoute ,so req.user should already be set with the logged-in user info
  
    const {image , ...otherData}= req.body
    //destrusture the request body
    //image ->new profile picture(base 64string)
    //oterdata -> all other fields (eg name, email)

    let updatedData= otherData
    //initializes the updatedDatawith all the other field that were provided (other than image)

    if(image){
        //base 64 format
        if(image && image.startsWith("data:image")){
            try {
                const uploadResponse= await cloudinary.uploader.upload(image)
                //takes your base64 image string and uploads it to cloudianry
                //cloudinary returns an object with lots of information eg({
                
  "asset_id": "e3c7f...",
  "public_id": "user_profiles/abc123",
  "secure_url": "https://res.cloudinary.com/demo/image/upload/v169582/user_profiles/abc123.png",
  "url": "http://res.cloudinary.com/demo/image/upload/v169582/user_profiles/abc123.png",
  ...
}
)

                updatedData.image=uploadResponse.secure_url//adds that ur to the updatedData object
                //this is the http link to the updated image
                //it is the one you want to store in mongodb coz your frontend can directly use it in <img src=""
                //saves onlu the secure cloudinary url to your user object in MONGODB
                
            } catch (error) {
                console.error("error uploading image",error)
                //if(image){} -> makes sure the image variable exists before doing anything
               //if(image && image.startsWith("data:image")){}->double checks if the image exists and begin with "data.image"(base64 format)
               //this prevents trying to upload a url or some random string
               //const uploadResponse=await cloudinary.uploader.upload(image ->uploads the base64 imagestring to cloudinary
               //cloudinary returns an object with details like secure_url
            }
        }

    }
    const updatedUser= await User.findByIdAndUpdate(
        req.user.id,
        updatedData,
        {new:true}
    )

    res.status(200).json({
        success: true,
        user:updatedUser
    })
}
catch(error){
    console.log("error in updatingprofile",error)
    res.json(500).json({
        message:"internal server error"
    })

}

}
*/
/*

import cloudinary from "../config/cloudinary.js";
import User from "../models/user.js";

export const updateProfile = async (req, res) => {
	try {
		// Extract image separately and the rest into otherData
		const { image, ...otherData } = req.body;

		let updatedData = { ...otherData };

		// If user sends image (base64 format), upload to Cloudinary
		if (image && image.startsWith("data:image")) {
			try {
				const uploadResponse = await cloudinary.uploader.upload(image, {
					folder: "user_profiles", // optional folder in Cloudinary
				});

				updatedData.image = uploadResponse.secure_url; // store the Cloudinary URL
			} catch (error) {
				console.error("Error uploading image:", error);
				return res.status(400).json({
					success: false,
					message: "Error uploading image",
				});
			}
		}

		// Temporarily update a test user (we'll combine with auth later)
		// Replace "SOME_USER_ID" with a real MongoDB ObjectId from your User collection
		const updatedUser = await User.findByIdAndUpdate(
			"SOME_USER_ID",
			updatedData,
			{ new: true }
		);

		if (!updatedUser) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		res.status(200).json({
			success: true,
			user: updatedUser,
		});
	} catch (error) {
		console.error("Error in updateProfile:", error);
		res.status(500).json({
			success: false,
			message: "Internal server error",
		});
	}
};


// Get profile
export const getProfile = async (req, res) => {
	try {
		// For now, just pick a test user ID
		const userId = "SOME_USER_ID"; // later: use req.user.id after auth

		const user = await User.findById(userId).select("-password"); 
		// exclude password field for safety

		if (!user) {
			return res.status(404).json({
				success: false,
				message: "User not found",
			});
		}

		res.status(200).json({
			success: true,
			user,
		});
	} catch (error) {
		console.error("Error in getProfile:", error);
		res.status(500).json({
			success: false,
			message: "Internal server error",
		});
	}
};

*/
import User from "../models/user.js";
import cloudinary from "../config/cloudinary.js";

export const updateProfile = async (req, res) => {

	try {
		const { image, username } = req.body;
		let updatedData = { username };

		// If user sends base64 image → upload to Cloudinary
		if (image) {
			if (image.startsWith("data:image")) {
				const uploadResponse = await cloudinary.uploader.upload(image, {
					folder: "user_profiles",
				});
				updatedData.image = uploadResponse.secure_url;
			} else {
				updatedData.image = image; // if it's already a URL
			}
		}

		const updatedUser = await User.findByIdAndUpdate(
			req.user._id, // ✅ from middleware
			updatedData,
			{ new: true }
		);

		if (!updatedUser) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		res.status(200).json({ success: true, user: updatedUser });
	} catch (error) {
		console.error("Error in updateProfile:", error);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
};


export const getProfile = async (req, res) => {

	try {
		const user = await User.findById(req.user._id).select("-password");

		if (!user) {
			return res.status(404).json({ success: false, message: "User not found" });
		}

		res.status(200).json({ success: true, user });

		console.log("Cookies:", req.cookies);

	} catch (error) {
		console.error("Error in getProfile:", error);
		res.status(500).json({ success: false, message: "Internal server error" });
	}
};
