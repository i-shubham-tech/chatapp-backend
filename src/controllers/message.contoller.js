import { getUserSocketId, io } from "../lib/socket.js";
import cloudinary from "../lib/upload.cloudnary.js";
import { getMessage, getMessageById, setMessage } from "../models/message.model.js";
import { getAllUsersExceptByID, } from "../models/user.model.js";

export const getUser = async (req, res) => {
    try {

console.log(req.user)

        const { id: myID } = await req.user;

        const fetchslideUsers = await getAllUsersExceptByID(myID)

        if (!fetchslideUsers) return res.status(400).json({ message: "No slide User Avaliable" });

        res.status(200).json(fetchslideUsers);



    } catch (error) {
        console.log("i am error", error)

    }


}

export const getUserMessage = async (req, res) => {

    const { id: myID } = await req.user;
    const { id: receiverID } = await req.params;
    try {
        const Messages = await getMessage(myID, receiverID)
        res.status(200).json({ Messages })


    } catch (error) {
        res.status(500).json({ message: "INTERNAL SERVER ERROR" })

    }


}

export const setUserMessage = async (req, res) => {
    try {

        const { id: receiverID } = await req.params;
        const { id: myID } = await req.user;
        const { text } = await req.body;
        let { path: image } = req.file;
        console.log(receiverID, myID, image, text)

        if (image) {
            const uploadResponse = await cloudinary.uploader.upload(image)
            image = uploadResponse.secure_url;
        }

        const new_message_id = await setMessage(myID, receiverID, text, image);
        console.log(new_message_id)

        const new_message = await getMessageById(new_message_id)

        const recevicerSocketId = await getUserSocketId(receiverID)

        if (recevicerSocketId) {
            io.to(recevicerSocketId).emit("newMessage", new_message)

        }
        if (new_message) {
            res.status(201).json({ message: "send succesfully", data: new_message })
        }
        else {
            res.status(400).json({ message: "Message is not Send" })

        }

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "INTERNAL SERVER ERROR" })

    }









}
export const setTextUserMessage = async (req, res) => {
    try {

        const { id: receiverID } = await req.params;
        const { id: myID } = await req.user;
        const { text } = await req.body;
        const messages_id = await setMessage(myID, receiverID, text, null);
        const new_message = await getMessageById(messages_id)
        console.log(new_message)

        const recevicerSocketId = await getUserSocketId(receiverID)
        console.log(recevicerSocketId)

        if (recevicerSocketId) {
            io.to(recevicerSocketId).emit("newMessage", new_message)
        }
        if (new_message) {
            res.status(201).json({ message: "send succesfully",data:new_message })
        }
        else {
            res.status(400).json({ message: "Message is not Send" })

        }


    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "INTERNAL SERVER ERROR" })

    }









}