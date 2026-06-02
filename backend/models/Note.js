const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, default: "normal" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    pinned: { type: Boolean, default: false },
    deleted: { type: Boolean, default: false },
    attachments: [{ type: String }],
    
    // Collaboration features
    collaborators: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        permission: { type: String, enum: ["view", "edit", "admin"], default: "edit" }
      }
    ],
    teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
    isShared: { type: Boolean, default: false },
    sharedWith: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    
    // Comments
    comments: [{ type: mongoose.Schema.Types.ObjectId, ref: "Comment" }],
    
    // Real-time sync
    version: { type: Number, default: 1 },
    lastEditedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    editHistory: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        content: String,
        timestamp: { type: Date, default: Date.now }
      }
    ]
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Note", noteSchema);
