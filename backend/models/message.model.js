import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ✅ media bhi allowed
    messageType: {
      type: String,
      enum: ["text", "media", "image", "video", "audio"],
      required: true,
    },

    text: {
      type: String,
      default: "",
    },

    media: {
      type: String, // image / video / audio url
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const Message = mongoose.model("Message", messageSchema);
export default Message;
