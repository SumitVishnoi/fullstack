import express from "express"
import { deleteMessage, getContacts, getMessages, sendMessage, updateMessage } from "../controllers/chat.controller.js"
import { authenticateUser } from "../middlewares/auth.middleware.js"

const router = express.Router()

router.get("/users", authenticateUser, getContacts)
router.post("/message/:receiverId", authenticateUser, sendMessage)
router.get("/:userId", authenticateUser, getMessages)
router.put("/:id", authenticateUser, updateMessage)
router.delete("/:id", authenticateUser, deleteMessage)

export default router