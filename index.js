const express = require("express");
const mongoose = require("mongoose");
const app = express();
const router = require("./router");
const cors = require("cors");
const bodyparser = require("body-parser");
const path = require("path");
const http = require("http");
const { Server }= require("socket.io")
const dotenv =require("dotenv");
dotenv.config();
const DB = process.env.DB;


const server = http.createServer(app);
// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: "*", // or your frontend URL (e.g., "http://localhost:5173")
    methods: ["GET", "POST", "PUT", "DELETE"],
  },
});


// Socket.IO events
// ====================
io.on("connection", (socket) => {
  console.log(`A user connected: ${socket.id}`);

  // Optional: join specific room (e.g., for order tracking)
  socket.on("joinRoom", (roomId) => {
    socket.join(roomId);
    console.log(`User joined room: ${roomId}`);
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});


app.use(cors());
app.use(cors({
    origin: "http://localhost:6500", // or wherever your HTML runs
    credentials: true
}));
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({ extended: true }))
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use('/assets', express.static(path.join(__dirname, "assets")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "fastbite.html"));
});

// Make io accessible in controllers (for emitting order updates)
app.use((req, res, next) => {
  req.io = io;
  next();
});
app.use("/",router);

server.listen(6500,async()=>{
    console.log("server is running on http://localhost:6500");
    try {
        await mongoose.connect(DB);
        console.log("connected to DB");
    } catch (error) {
       console.log("database not connected", error);

    }
});
