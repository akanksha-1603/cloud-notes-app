const Note = require("../models/Note");

// Create
exports.createNote = async (req, res) => {
    const note = new Note(req.body);
    const saved = await note.save();
    res.json(saved);
};

// Get all
exports.getNotes = async (req, res) => {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
};

// Delete
exports.deleteNote = async (req, res) => {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
};

// Update
exports.updateNote = async (req, res) => {
    const updated = await Note.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updated);
};