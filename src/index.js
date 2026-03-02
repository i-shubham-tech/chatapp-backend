import express from "express";
import cookieParser from "cookie-parser"
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js"
import dotenv from "dotenv"
import cors from "cors"
import { errorHandler, notFound } from "./middleware/error.middleware.js";
import { connectDB } from "./lib/jd.js";
import { app ,server} from "./lib/socket.js";
// import { app,server } from "./lib/socket.js";


dotenv.config();


const port = process.env.PORT;

connectDB()

//middleware    
app.use(express.json())
app.use(cookieParser())
app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }))
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))

//routes
app.get("/health", (req, res) => {
    res.status(200).json({ status: true })
})
app.use("/api/auth", authRoutes)
app.use("/api/message", messageRoutes)

//error middleware
app.use(notFound)
app.use(errorHandler)

//listen to the port
server.listen(port, () => {
    console.log("server is running on port", port)
})

export default app