import Attendance from "../models/attendance.js"

export const checkIn= async(req,res)=>{
    try {
        const userId= req.user._id
      

        const today= new Date()
        today.setHours(0,0,0,0)

        let records= await Attendance.findOne({
            user:userId,
            date:today
        })
        if(records){
            return res.status(400).json({
                success:false,
                message:"you have already checking today"
            })
        }

        const attendance= await Attendance.create({
            user:  userId,
            checkIn:new Date(),
            date:today
        })

        res.status(201).json({
            success:true,
            message:"checked in successfully",
            data:attendance
        })
    } catch (error) {
        res.status(200).json({
            success:false,
            message:"server error",
            error:error.message
        })
        
    }
}

export const checkOut = async(req,res)=>{
    try {
        const today= new Date()
        today.setHours(0,0,0,0,0)

        //find todays record for this user
        let record= await Attendance.findOne({
            user:req.user._id,
            date:today
        })

        if(!record){
            return res.status(400).json({
                success:false,
                message:"you didnt report today"
            })
        } 
        if(record.checkOut){
            return res.status(400).json({
                success:false,
                message:"you have already checking today"
            })
        }

        record.checkOut= new Date()
        await record.save()

        res.status(200).json({
            success:true,
            message:"checked out success successfully",
            data:record
        })



    } catch (error) {
        res.status(500).json({
            success:false,
            message:"server error",
            error:error.message
        })
        
    }
}

export const viewAttendance= async(req,res)=>{
    try {
        const records= (await Attendance.find().populate("user","username image"))//pulss the user infor from the User madel
        
        if(!records || records.length===0){
            return res.status(404).json({
                success:false,
                message:"no attendance found"
            })
        }

        res.status(200).json({
            success:true,
            count:records.length,
            data:records
        })

    } catch (error) {
        res.status(500).json({
            success:false,
            message:"server error",
            error:error.message
        })
        
    }
}

export const userAtendance= async(req,res)=>{
    try {
        const {workerId}= req.params

        const workerRecord= await Attendance.find({user:workerId}).populate("user","username image")

        if(!workerRecord){
            return res.status(404).json({
                success:false,
                message:"this worker does not exist"
            })
        }

        res.status(200).json({
            success:true,
            message:"user found successfully",
            data:workerRecord
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}
export const dateAttendance= async(req,res)=>{
    try {
        const {date}= req.params

        //convert params string into Date object
        const targetDate= new Date(date)
        targetDate.setHours(0,0,0,0)

        const records= await Attendance.find({date:targetDate}).populate("user","username image")

        if(!records || records.length===0){
            return res.status(400).json({
                success:false,
                message:"no user reported on this date",
                
            })
        }
        res.status(200).json({
            success:true,
            message:"this are the records",
            data:records

        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"internal server error",
            error:error.message
        })
        
    }
}


export const markAttendance = async (req, res) => {
  try {
    const { userId, status } = req.body;

    // normalize today’s date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // check if attendance already exists for today
    const existing = await Attendance.findOne({ user: userId, date: today });

    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "Attendance already marked for today" });
    }

    const attendance = await Attendance.create({
      user: userId,
      status,
      date: today,
    });

    res.status(201).json({
      success: true,
      message: "Attendance marked successfully",
      attendance,
    });
  } catch (err) {
    if (err.code === 11000) {
      // duplicate key error from unique index
      return res.status(400).json({
        success: false,
        message: "Attendance already marked for today",
      });
    }

    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const deleteAttendance = async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Attendance deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// Update today's attendance for a user
export const updateAttendance = async (req, res) => {
  try {
    const { userId, status } = req.body;

    if (!userId || !status) {
      return res.status(400).json({ success: false, message: "User ID and status are required" });
    }

    // Get today's date at 00:00:00
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Find today's attendance for this user
    let attendance = await Attendance.findOne({
      user: userId,
      date: { $gte: today },
    });

    if (!attendance) {
      return res.status(404).json({
        success: false,
        message: "No attendance found for this user today",
      });
    }

    // Update status
    attendance.status = status;
    await attendance.save();

    res.status(200).json({
      success: true,
      message: `Attendance updated to ${status}`,
      data: attendance,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};


