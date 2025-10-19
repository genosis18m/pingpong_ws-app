"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const wss = new ws_1.WebSocketServer({ port: 8000 });
//wheenever soomething happens sockets works
wss.on("connection", function (socket) {
    socket.on("message", (e) => {
        //here 'e' is nothing but a message
        if (e.toString() === "ping") {
            socket.send("pong");
        }
    });
});
//# sourceMappingURL=index.js.map