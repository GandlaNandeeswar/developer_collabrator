require("dotenv").config();

const http = require("http");

const { Server } = require("socket.io");

const app = require("./server/app");

const socketHandler = require(
  "./server/sockets/socket"
);

const PORT = process.env.PORT || 5000;


// Create HTTP server
const server = http.createServer(app);


// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});


// Run socket handler
socketHandler(io);


// Start server
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});