import { WebSocketServer } from "ws";

const wss = new WebSocketServer({port: 8000});

//wheenever soomething happens sockets works
wss.on("connection",function(socket){

    socket.on("message", (e) => {
        //here 'e' is nothing but a message

        if (e.toString() === "ping"){

            socket.send("pong");
        }
    })
})