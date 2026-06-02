const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: String,
  password: String,
  username: { type: String, unique: true },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },
  teams: [{ type: mongoose.Schema.Types.ObjectId, ref: "Team" }],
  isOnline: { type: Boolean, default: false },
  lastSeen: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);