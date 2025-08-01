import User from "../models/User.js";
import Message from "../models/Message.js";
import cloudinary from "../lib/cloudnary.js";
import { io, userSocketMap } from "../server.js";

// Get all users except the logged-in user and count unseen messages
export const getUsersForSidebar = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get users excluding the logged-in user and omit password
    const filteredUsers = await User.find({ _id: { $ne: userId } }).select("-password");

    // Count number of messages not seen from each user
    const unseenMessages = {};
    const promises = filteredUsers.map(async (user) => {
      const messages = await Message.find({
        senderId: user._id,
        receiverId: userId,
        seen: false,
      });

      if (messages.length > 0) {
        unseenMessages[user._id] = messages.length;
      }
    });

    await Promise.all(promises); // Wait for all DB operations to complete

    res.json({
      success: true,
      users: filteredUsers,
      unseenMessages,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      success: false,
      message:error.message,
    });
  }
};

// Get all messages for selected user
export const getMessages = async (req, res) => {
  try {
    const { id: selectedUserId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: selectedUserId },
        { senderId: selectedUserId, receiverId: myId },
      ],
    })
    // .sort({ createdAt: 1 });

    await Message.updateMany(
      { senderId: selectedUserId, receiverId: myId },
      { seen: true }
    );

    res.json({ success: true, messages });
  } catch (error) {
    console.error("Error getting messages:", error);
    res.status(500).json({ success: false, message: "Failed to get messages" });
  }
};

// api to mark message seen using message id

export const markMessageAsSeen=async(req,res)=>{
    try {
        const {id} = req.params;
        await Message.findByIdAndUpdate(id,{seen:true})
        res.json({success:true})
    } catch (error) {
        console.log(error.message);
        res.josn({success:false,message:error.message})
    }
}



// Send message to selected user
export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const receiverId = req.params.id;
    const senderId = req.user._id;

    let imageUrl;
    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      text,
      image: imageUrl
    });

    // emit the new message to the receiver socket
    // Get receiver's socket ID from map
const receiverSocketId = userSocketMap[receiverId];

// If receiver is online, emit real-time message via Socket.IO
if (receiverSocketId) {
  io.to(receiverSocketId).emit("new message", newMessage);
}

// Send response back to sender
res.json({ success: true, newMessage });


  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: error.message });
  }
};
