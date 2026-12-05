import express from "express"
import { deleteMessage, getMessages, sendMessage, updateMessage } from "../controllers/chat.controller.js"
import { authenticateUser } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.post("/message/:receiverId", authenticateUser, sendMessage)
router.get("/:userId", authenticateUser, getMessages)
router.put("/:id", authenticateUser, updateMessage)
router.delete("/:id", authenticateUser, deleteMessage)

export default router