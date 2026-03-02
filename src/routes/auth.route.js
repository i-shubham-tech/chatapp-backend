import express from "express"
import { checkAuth, login, logout, signup, updateProfile } from "../controllers/auth.controller.js";
import { protectAuth } from "../middleware/auth.middleware.js";
import upload from "../lib/multer.js";

const router=express.Router();

router.post("/signup",signup)

router.post("/login",login)

router.post("/logout",logout)

router.put("/updateProfile",protectAuth,upload.single("profilePic"),updateProfile)

router.get("/checkAuth",protectAuth,checkAuth)




export default router;