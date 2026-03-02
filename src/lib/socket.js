import { Server } from "socket.io"
import http from "http"
import express from "express"


const app = express();
const server = http.createServer(app)
const activeUser = new Map()
const io = new Server(server, {
    cors: {
        origin:"*",

    }
})
const getUserSocketId = (userId) => {
    if (!activeUser.has(userId)) {
        return false
    }

    return activeUser.get(userId)



}

io.on("connection", (socket) => {
    console.log("user is connected", socket.id)
    const userId = socket.handshake.query.userId
    activeUser.set(userId, socket.id)
    console.log([...activeUser.keys()])
    io.emit("activeUser",JSON.stringify([...activeUser.keys()]))

    socket.on("disconnect", () => {
        console.log("user is disconnected", socket.id)
        activeUser.delete(userId)

        console.log([...activeUser.keys()])
        io.emit("activeUser", JSON.stringify([...activeUser.keys()]))

    })



})


export { app, server, io, getUserSocketId }
