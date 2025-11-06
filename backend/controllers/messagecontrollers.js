/*
import Conversation from "../models/conversation.js"
import Message from "../models/messages.js"

export const sendmessage= async(req,res)=>{

    try {
        const senderId= req.user
        const {receiverId}= req.params
        const {message}= req.body
        let conversation= await Conversation.findOne({
            participants:{
                $all:[senderId,receiverId]
            }
        })
        if(!conversation){
            conversation= await Conversation.create({
                participants:
                    [senderId,receiverId]//$all is only for finding documents not creating
                ,
                messages:[]
            })
        }
        const newmessage= await Message.create({
            senderId,
            receiverId,
            message
        })
        conversation.messages.push(newmessage)

        await conversation.save()
        await newmessage.save()

        res.status(200).json({
            success:true,
            conversation
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"message not sent"
        })
        
    }
}
    */
   
   import Conversation from "../models/conversation.js"
import Message from "../models/messages.js"
import mongoose from "mongoose"

export const sendmessage = async (req, res) => {
    try {
        // 1. Get the senderId from req.user (this assumes you already have authentication middleware setting req.user)
        const senderId = req.user._id

        // 2. Get the receiverId from the request parameters (/send/:receiverId)
        const { receiverId } = req.params

        // 3. Get the message text from the request body
        const { message } = req.body

          if (!receiverId) {
      return res.status(400).json({
        success: false,
        message: "receiverId is required"
      })
    }

        // 4. Check if a conversation already exists between sender and receiver
        let conversation = await Conversation.findOne({
            participants: { $all: [senderId, receiverId] } // means both must be inside participants array
        })

        // 5. If no conversation exists, create a new one
        if (!conversation) {
            conversation = await Conversation.create({
                participants: [senderId, receiverId] , //it is only for finding documents not for creating
                messages: []
            })
        }

        // 6. Create a new message document
        const newmessage = await Message.create({
            senderId,
            receiverId,
            message
        })

        // 7. Push the message reference into the conversation’s messages array
        conversation.messages.push(newmessage)

        // 8. Save both conversation and message
        await conversation.save()
        await newmessage.save()

        // 9. Send response back
        res.status(200).json({
            success: true,
            conversation
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "message not sent",
            error:error.message
        })
    }
}
export const getmessages= async(req,res)=>{
    try {
        const {conversationId}= req.params

        const conversation = await Conversation.findById(conversationId)
        .populate({
            path:"messages",//populate the messages
            populate:[    //inside each message , populate sender and receiver
                {
                    path:"senderId",
                    select:"username image" //only return this fields from user
                },
                {
                    path:"receiverId",
                    select:"username image"
                }

            ]
        })

        if(!conversation){
            return res.status(404).json({
                message:"no conversation found"
            })
        }
 res.status(200).json({
                success:true,
               message: conversation.messages

     } )
        
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"server error",
            error:error.message
        })
        
    }

}
    
   /*
import Conversation from "../models/conversation.js";
import Message from "../models/messages.js";
import mongoose from "mongoose";

// Send a message
export const sendmessage = async (req, res) => {
  try {
    const senderId = new mongoose.Types.ObjectId(req.user._id); // ✅ Correct cast
    const { receiverId } = req.params;
    const { message } = req.body;

    if (!receiverId) {
      return res.status(400).json({
        success: false,
        message: "receiverId is required",
      });
    }

    // ✅ Ensure receiverId is also ObjectId
    const receiverObjectId = nereceiverId);

    // Check if conversation exists
    let conversation = await Conversation.findOne({
      participants: { $all: [senderId, receiverObjectId] },
    });

    // If no conversation exists, create one
    if (!conversation) {
      conversation = await Conversation.create({
        participants: [senderId, receiverObjectId],
        messages: [],
      });
    }

    // Create a new message
    const newmessage = await Message.create({
      senderId,
      receiverId: receiverObjectId,
      message,
    });

    // Push the message into the conversation
    conversation.messages.push(newmessage._id);

    // Save both
    await conversation.save();

    res.status(200).json({
      success: true,
      conversation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "message not sent",
      error: error.message,
    });
  }
};

// Get messages
export const getmessages = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const conversation = await Conversation.findById(conversationId).populate("messages"); // ✅ populate if needed

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "no conversation found",
      });
    }

    res.status(200).json({
      success: true,
      messages: conversation.messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "server error",
      error: error.message,
    });
  }
};
*/