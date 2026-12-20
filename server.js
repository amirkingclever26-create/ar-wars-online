
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.get("/", (req, res) => {
  res.send("AR WARS ONLINE SERVER IS RUNNING!");
});

io.on("connection", (socket) => {
  console.log("Player connected:", socket.id);

  socket.on("joinGame", (name) => {
    socket.data.playerName = name || "Player";
    socket.broadcast.emit("playerJoined", {
      id: socket.id,
      name: socket.data.playerName
    });
  });

  socket.on("disconnect", () => {
    console.log("Player disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
