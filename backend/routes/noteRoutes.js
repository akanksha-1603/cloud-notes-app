const express = require("express");
const router = express.Router();
const Note = require("../models/Note");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

// ➕ Add Note
router.post("/", auth, upload.array("attachments", 10), async (req, res) => {
  try {
    const attachments = req.files ? req.files.map((file) => file.filename) : [];
    const note = new Note({
      title: req.body.title,
      content: req.body.content,
      category: req.body.category || "normal",
      userId: req.user.id,
      attachments,
    });
    await note.save();
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📥 Get Notes
router.get("/", auth, async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { userId: req.user.id };
    const notes = await Note.find({ ...filter, deleted: false });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📊 Get Stats
router.get("/stats", auth, async (req, res) => {
  try {
    const filter = req.user.role === "admin" ? {} : { userId: req.user.id };
    const totalNotes = await Note.countDocuments({ ...filter, deleted: false });
    const totalBooks = await Note.countDocuments({ ...filter, category: "book", deleted: false });
    const pinnedNotes = await Note.countDocuments({ ...filter, pinned: true, deleted: false });
    const deletedNotes = await Note.countDocuments({ ...filter, deleted: true });
    const recentActivity = await Note.find({ ...filter, deleted: false }).sort({ updatedAt: -1 }).limit(5);
    res.json({ totalNotes, totalBooks, pinnedNotes, deletedNotes, recentActivity });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ❌ Delete Note
router.delete("/:id", auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: "Note not found" });

    if (note.userId.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ error: "Unauthorized" });
    }

    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📌 Toggle Pinned
router.patch("/:id/pin", auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: "Note not found" });

    if (note.userId.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ error: "Unauthorized" });
    }

    note.pinned = !note.pinned;
    await note.save();
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 🗑 Toggle Deleted
router.patch("/:id/delete", auth, async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: "Note not found" });

    if (note.userId.toString() !== req.user.id && req.user.role !== "admin") {
      return res.status(403).json({ error: "Unauthorized" });
    }

    note.deleted = !note.deleted;
    await note.save();
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
