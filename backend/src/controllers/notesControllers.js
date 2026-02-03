import Note from "../models/Note.js";
export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes).status(200);
  } catch (error) {
    console.log(error + "error from getAllNotes");
    res.status(500);
  }
};

export const createNote = async (req, res) => {
  try {
    const note = await Note.create(req.body);
    res.json(note).status(201);
  } catch (error) {
    console.log(error + "error from createNote");
    res.status(500);
  }
};

export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    await Note.findByIdAndUpdate(req.params.id, { title, content });
    res.status(200).json({ message: "Note updated successfully" });
  } catch (error) {
    console.log(error + "error from updateNote");
    res.status(500);
  }
};

export const deleteNote = async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.status(201).json({ message: "Note deleted successfully" });
  } catch (error) {
    console.log(error + "error from deleteNote");
    res.status(500);
  }
};

export const getNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    res.json(note).status(200);
  } catch (error) {
    console.log(error + "error from getNote");
    res.status(500);
  }
};
