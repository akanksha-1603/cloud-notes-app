const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    members: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        role: { type: String, enum: ["admin", "editor", "viewer"], default: "editor" },
        joinedAt: { type: Date, default: Date.now }
      }
    ],
    notes: [{ type: mongoose.Schema.Types.ObjectId, ref: "Note" }],
    isPublic: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Team", teamSchema);
