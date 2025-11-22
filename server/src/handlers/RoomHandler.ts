//for the sfu single forwardinf unit ;

import {Socket} from "socket.io";
import {v4 as UUIDv4} from "uuid";
const roomHandler=(socket:Socket)=>{
    const createRoom=()=>{
        const roomId=UUIDv4();
        socket.join(roomId);
     socket.emit("room-created",{roomId});
    }
    const joinRoom=()=>{
        console.log("New Room joined");
    }
    // we will call teh above two functiion when teh clients wil emit the events to create rooms or to join room;
    socket.on("create-room",createRoom);
    socket.on("join-room",joinRoom);

}
export default roomHandler;