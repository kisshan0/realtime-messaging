import express from "express"
import { Server } from "socket.io";
import cors from "cors";
import http from "http";

import Config from "./config.js";

const app = express();
const server = http.createServer(app);

const io = new Server(server, { cors: { origin: "*" } })

if (Config.AUTH_ENABLED) {
    io.use((socket, next) => {
        const token = socket.handshake.auth?.token || socket.handshake.query?.token;;

        if (!token) {
            return next(new Error("Invalid authentication token"));
        }

        // NOTE: I didn't implemented authentication, to keep things simple here. If user have authentication token that means they are authenticated in this scenerio and that will be there username.
        socket.data = { username: token }
        next();
    })
}

io.on("connection", (socket) => {
    const username = socket.data?.username

    socket.on("join-inbox", (message) => {
        const inboxId = message?.inboxId;

        if (!inboxId) {
            socket.emit("message-err", { message: "Invalid inboxId to join" })
            return null;
        }

        socket.join(inboxId);
        io.to(inboxId).emit("status-update", { inboxId: inboxId, status: "joined", sender: username })
    })

    socket.on("send-message", (message) => {
        const inboxId = message?.inboxId;
        const msg = message?.message;

        if (!inboxId || !message) {
            socket.emit("message-error", { message: "invalid message recieved for send-message" })

            return null;
        }

        io.to(inboxId).emit("message", { inboxId, message: msg, sender: username })
    })

    socket.on("status", (message) => {
        const inboxId = message?.inboxId;
        const status = message?.status;

        if (!inboxId || !status) {
            socket.emit("message-error", { message: "invalid message recieved for status-typing" })

            return null;
        }

        io.to(inboxId).emit("status-update", { inboxId: inboxId, status, sender: username })
    })

    socket.on("leave-inbox", (message) => {
        const inboxId = message?.inboxId;

        if (!inboxId) {
            socket.emit("message-err", { message: "Invalid inboxId to leave" })
            return null;
        }

        socket.leave(inboxId)
        io.to(inboxId).emit("status-update", { inboxId: inboxId, status: "left", sender: username })
    })
})

server.listen(Config.PORT, () => {
    console.log(`App is running on port ${Config.PORT}`)
})