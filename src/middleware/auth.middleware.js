import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import { getUserById } from "../models/user.model.js";

export const protectAuth = async (req, res, next) => {

    try {
       

        const token = await req.cookies.token;
        console.log(token)



        if (!token) return res.status(400).json({ message: "Please login to access this page" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET, (error, user) => {
            if (error) return res.status(400).json({ message: "Please login to access this page" });
            return user;
        });

        const user = await getUserById(await decoded.userID);


        if (!user) return res.status(400).json({ message: "user not found" });


        req.user = user
        next();


    } catch (error) {
        console.log(error)
    }
}