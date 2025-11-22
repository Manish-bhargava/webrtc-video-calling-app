import cors from "cors";
import express from "express";
import http from "http";
import roomHandler from "./handlers/RoomHandler.js";
import {Server} from "socket.io";
import ServerConfig from "./config/serverConfig.js"; // Add .js extension
const app = express();
app.use(cors());
console.log("sevre ris created");
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"],
    },
});
io.on("connection", (socket) => {
    console.log("user is connected");
    roomHandler(socket);
    socket.on("disconnect", () => {
        console.log("user is disconntec");
    });
});

server.listen(ServerConfig.PORT, () => {
    console.log(`Server is up and listening oo  on port ${ServerConfig.PORT}`);
});
