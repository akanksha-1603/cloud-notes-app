const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const http = require("http");
const socketIo = require("socket.io");

const noteRoutes = require("./routes/noteRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const server = http.createServer(app);

// Socket.IO with CORS
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/notes", noteRoutes);
app.use("/api/auth", authRoutes);

// WebSocket handlers
const activeUsers = new Map(); // Track active users

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // User joins a note editing session
  socket.on("joinNote", (data) => {
    const { noteId, userId, username } = data;
    socket.join(`note:${noteId}`);
    
    if (!activeUsers.has(noteId)) {
      activeUsers.set(noteId, []);
    }
    activeUsers.get(noteId).push({ userId, username, socketId: socket.id });
    
    // Broadcast that user is online
    io.to(`note:${noteId}`).emit("userOnline", { userId, username });
  });

  // Real-time note editing
  socket.on("noteUpdate", (data) => {
    const { noteId, content, userId, username } = data;
    io.to(`note:${noteId}`).emit("contentChange", { 
      content, 
      userId, 
      username,
      timestamp: new Date()
    });
  });

  // Comment added
  socket.on("commentAdded", (data) => {
    const { noteId, comment } = data;
    io.to(`note:${noteId}`).emit("newComment", comment);
  });

  // User typing indicator
  socket.on("userTyping", (data) => {
    const { noteId, userId, username } = data;
    socket.to(`note:${noteId}`).emit("typing", { userId, username });
  });

  socket.on("userStopTyping", (data) => {
    const { noteId, userId } = data;
    socket.to(`note:${noteId}`).emit("stopTyping", { userId });
  });

  // Cursor position sync
  socket.on("cursorUpdate", (data) => {
    const { noteId, userId, position } = data;
    socket.to(`note:${noteId}`).emit("cursorChange", { userId, position });
  });

  // User goes offline
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    
    activeUsers.forEach((users, noteId) => {
      const index = users.findIndex(u => u.socketId === socket.id);
      if (index !== -1) {
        const user = users[index];
        users.splice(index, 1);
        io.to(`note:${noteId}`).emit("userOffline", { userId: user.userId });
      }
    });
  });
});

// DB connection
mongoose.connect("mongodb://127.0.0.1:27017/notesapp")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Server
server.listen(5000, () => {
  console.log("Server running on port 5000");
});