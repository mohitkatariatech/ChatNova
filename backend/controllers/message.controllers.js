import { isObjectIdOrHexString } from "mongoose";
import uploadOnCloudinary from "../config/cloudinary.js";
import Conversation from "../models/conversation.model.js";
import Message from "../models/message.model.js";
import { io, getReceiverSocketId } from "../socket/socket.js";

export const sendMessage = async (req, res) => {
  try {

   
    const sender = req.userId;
    const receiver = req.params.receiver; // fix here

    let media = null;
    if (req.file) {
      const uploaded = await uploadOnCloudinary(req.file.path);
     media = uploaded;
    }

 const newMessage = await Message.create({
  sender,
  receiver,
  messageType: req.file ? "media" : "text",
  text: req.body.message || "",   // ✅ FIX HERE
  media,
});


    // Conversation
    let conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [sender, receiver],
        messages: [newMessage._id],
      });
    } else {
      conversation.messages.push(newMessage._id);
      await conversation.save();
    }

   const receiverSocketId = getReceiverSocketId(receiver);

if (receiverSocketId) {
  io.to(receiverSocketId).emit("newMessage", newMessage);
}



    return res.status(201).json(newMessage);
  } catch (err) {
    console.log("Send Message Error:", err);
    return res.status(500).json({ message: "send message error" });
  }
};



export const getMessages = async (req, res) => {
  try {
    const sender = req.userId;
    const { receiver } = req.params;

    const conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    }).populate("messages");

    if (!conversation) {
      return res.status(200).json([]);
    }

    return res.status(200).json(conversation.messages);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "get message error" });
  }
};

