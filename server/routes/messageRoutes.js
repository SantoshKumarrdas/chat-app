// routes/messageRoutes.js

import express from "express";
import { protectRoute } from "../middleware/auth.js";
import {
  getMessages,
  getUsersForSidebar,
  markMessageAsSeen,
  sendMessage,
} from "../controllers/messageControllers.js";

const messageRouter = express.Router();

// Route to get all users for sidebar
messageRouter.get("/users", protectRoute, getUsersForSidebar);

// Route to get messages with a specific user
messageRouter.get("/:id", protectRoute, getMessages);

// Route to mark messages as seen
messageRouter.put("/mark/:id", protectRoute, markMessageAsSeen);
messageRouter.post("/send/:id",protectRoute,sendMessage)

export default messageRouter;
