import mongoose from "mongoose";
import messageModel from "../models/message.model.js";
import userModel from "../models/user.model.js";

export const getContacts = async (req, res) => {
  try {
    const contacts = await userModel
      .find({ _id: { $ne: req.user._id } })
      .select("name email")
      .sort({ name: 1 })
      .lean();

    return res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    console.error("getContacts error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load contacts",
    });
  }
};

export const getMessages = async (req, res) => {
  try {
    const { userId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, message: "Invalid contact" });
    }

    const messages = await messageModel
      .find({
        $or: [
          { sender: req.user._id, receiver: userId },
          { sender: userId, receiver: req.user._id },
        ],
      })
      .sort({ createdAt: 1 })
      .lean();

    return res.status(200).json({ success: true, data: messages });
  } catch (error) {
    console.error("getMessages error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to load messages",
    });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { receiverId } = req.params;
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";

    if (!mongoose.Types.ObjectId.isValid(receiverId)) {
      return res.status(400).json({ success: false, message: "Invalid contact" });
    }
    if (!message) {
      return res.status(400).json({ success: false, message: "Message cannot be empty" });
    }

    const receiver = await userModel.findById(receiverId).select("_id");
    if (!receiver || receiver._id.equals(req.user._id)) {
      return res.status(404).json({ success: false, message: "Contact not found" });
    }

    const data = await messageModel.create({
      sender: req.user._id,
      receiver: receiver._id,
      message,
    });

    return res.status(201).json({ success: true, data: data.toObject() });
  } catch (error) {
    console.error("sendMessage error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to send message",
    });
  }
};

export const updateMessage = async (req, res) => {
  try {
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";
    if (!message) {
      return res.status(400).json({ success: false, message: "Message cannot be empty" });
    }

    const data = await messageModel.findOneAndUpdate(
      { _id: req.params.id, sender: req.user._id },
      { message },
      { new: true, runValidators: true },
    );

    if (!data) {
      return res.status(404).json({ success: false, message: "Message not found" });
    }

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("updateMessage error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update message",
    });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    const data = await messageModel.findOneAndDelete({
      _id: req.params.id,
      sender: req.user._id,
    });

    if (!data) {
      return res.status(404).json({ success: false, message: "Message not found" });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("deleteMessage error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to delete message",
    });
  }
};
