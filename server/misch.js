//Original index.js (without the chat being persistent)
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io"; //For socket, see PedroTech vid, its not bad
// import requestLogger from "./middleware/requireLogger.js"
// import requireAuth from "./middleware/requireAuth.js"

const app = express();
const server = http.createServer(app);

// app.use(requestLogger);
app.use(cors());
app.use(express.json({limit: "1000mb"}))
app.use(express.urlencoded({ extended: true, limit: "100mb" }));

const io = new Server(server, {
    cors: {
        origin: "*",
    },
});


io.on("connection", (socket) => {
  console.log(`(index.js) User connected: ${socket.id.substring(0,3)}`);

  socket.on("sendMessage", (data) => {
    console.log(`(index.js) User ${socket.id.substring(0,3)} sendMessage: ${data}`);
    io.emit("receiveMessage", {
        username: data.username,
        message: data.message,
        timestamp: new Date().toISOString()
    }); // broadcast to all //or socket.broadcast.emit("receiveMessage", data); which one?
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});


app.get("/", (req,res)=> {
    res.send("TIGER IS FAST AF BOII");
});

// app.listen(process.env.PORT,() =>  {
//     console.log(`Server running on port ${process.env.PORT}`);
//     // console.log(`Example app listening at http://localhost:${process.env.PORT}`)
// });

//Can't have both app.listen and server.listen to the same port. Only can have one. Hence, use server.listen because that's the HTTP server that wraps Express and is used for Socket.IO.
server.listen(process.env.PORT, () => {
    console.log(`Server + Socket.IO running on port ${process.env.PORT}`);
    // console.log(`Example server listening at http://localhost:${process.env.PORT}`)
});


