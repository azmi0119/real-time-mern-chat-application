import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    messageType: {
      type: String,
      enum: ["text", "image", "file", "location", "contact"],
      default: "text",
    },
    message: {
      type: String,
      required: false,
    },
    attachment: {
      type: String, // DataURL or file URL
      required: false,
    },
    location: {
      lat: Number,
      lng: Number,
    },
    contact: {
      fullname: String,
      email: String,
      profilePic: String,
    },
  },
  { timestamps: true }
);

const Message = mongoose.model("message", messageSchema);

export default Message;
