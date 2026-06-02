const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema(
  {
    noteId: { type: mongoose.Schema.Types.ObjectId, ref: "Note", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true },
    mentions: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        username: String
      }
    ],
    replies: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        username: String,
        content: String,
        timestamp: { type: Date, default: Date.now }
      }
    ],
    resolved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Comment", commentSchema);
