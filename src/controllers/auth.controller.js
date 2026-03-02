import bcrypt from "bcryptjs"
import { findEmail, AddUser, updateUserProfile, getUserById, getUserByEmail } from "../models/user.model.js"
import dotenv from "dotenv";
import cloudinary from "../lib/upload.cloudnary.js";
import jwt from "jsonwebtoken"
dotenv.config()


export const signup = async (req, res) => {

    try {
        // Extract data from the request body
        const { username, email, password } = await req.body;


        //Validating the data
        if (!(username) || !(email) || !(password)) return res.status(400).json({ message: "All field are required" });

        if (await findEmail(email)) return res.status(400).json({ message: "Email already exist" });

        if (password.length < 6) return res.status(400).json({ message: "Password length must be 6 or more" });

        //hashed the password with hashed value
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)

        // insert the data
        const newUser = await AddUser(username, email, hashedPassword);

        // check user is created
        if (newUser) {
            res.status(201).json({ newUser, message: "Account created successfully" })
        }
        else {
            res.status(400).json({ message: "Invaild user data" })
        }


    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "INTERNAL SERVER ERROR" })
    }
}

export const login = async (req, res) => {

    //extract the data from request body
    const { email, password } = await req.body;
    try {

        if (!(email) || !(password)) return res.status(400).json({ message: "All field are mandatory" });



        if (! await findEmail(email)) return res.status(400).json({ message: "Invalid Credential" });

        const user = await getUserByEmail(email);


        const ispasswordValid = await bcrypt.compare(password, user.password)
        if (!ispasswordValid) return res.status(400).json({ message: "Invalid Credential" });

        const userData = await getUserById(user.id)

        const token = jwt.sign({ userID: userData.id }, process.env.JWT_SECRET, {
            expiresIn: "1h"
        })

        console.log(token)

        res.cookie("token", token, {
            maxAge: 1 * 60 * 60 * 1000,
            httpOnly: true,
            secure: true,      // 🔥 required (because Render is HTTPS)
            sameSite: "None"
        })


        res.status(200).json({ userData, message: "Login Succesfully" })

    } catch (error) {
        console.log("LOGIN DATABASE ERROR", error)
        res.status(500).json({ message: "INTERNAL SERVER ERROR" })
    }

}

export const logout = async (req, res) => {
    try {
        res.cookie("jwt", "", {
            maxAge: 0
        })
        res.status(200).json({ message: "Logout Successfully" })


    } catch (error) {
        res.status(500).json({ message: "INTERNAL SERVER ERROR" })


    }


}

export const updateProfile = async (req, res) => {

    const { profilePic } = await req.body;

    const userID = await req.user.id;

    try {

        if (!profilePic) return res.status(400).json({ message: "Profile pic is required" })

        const uploadPicResponse = await cloudinary.uploader.upload(profilePic);


        const updatedUser = await updateUserProfile(userID, uploadPicResponse.secure_url);

        if (updatedUser) {
            return res.status(200).json({ updatedUser, message: "Profile updated successfully" });
        }
        else {
            return res.status(400).json({ message: "Profile not update !Error" });
        }


    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Internal server error" });


    }


}

export const checkAuth = async (req, res) => {
    try {
        console.log(req.user)
        res.status(200).json(req.user);

    } catch (error) {
        console.log("Error in auth middleware ", error)
        res.status(500).json({ message: "Internal server error" });
    }
}
