import express from "express"
import { protectAuth } from "../middleware/auth.middleware.js";
import { getUser, getUserMessage, setUserMessage,setTextUserMessage } from "../controllers/message.contoller.js";
import upload from "../lib/multer.js";



const router=express.Router();

router.get("/users",protectAuth,getUser)

router.get("/get/:id",protectAuth,getUserMessage)

router.post("/send/:id",protectAuth,upload.single("image"),setUserMessage)
router.post("/sendtext/:id",protectAuth,setTextUserMessage)






export default router;