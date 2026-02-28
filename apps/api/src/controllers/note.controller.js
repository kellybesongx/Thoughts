
import { createNote, getAllNotes, deleteNote, updateNote } from '../services/note.service.js';
import { emitEvent } from "../analytics/analytics.js";
// const { emitEvent } = require("./analytics/analytics.js");
export async function createNoteHandler(req, res) {
    emitEvent("request_received", {
      route: "/notes",
    });
    
    const { title, content } = req.body;
    
    // Validation
    if (!title || !content) {
      emitEvent("request_error", {
        reason: "missing_fields",
      });
      return res.status(400).json({
        error: "title and content are required",
      });
    }
    
    try {
      await createNote(title, content);
      
      emitEvent("request_success", { route: "/notes" });
      
      return res.status(201).json({
        message: "Note created successfully",
      });
    } catch (err) {
      console.error("DB insert error:", err);
      emitEvent("request_error", {
        reason: "db_insert_failed",
      });
      return res.status(500).json({
        error: "Failed to insert note",
      });
    }
  }


  export async function getNotesHandler(req, res) {
  try {
    const data = await getAllNotes();
    // console.log("Controller:", data)
    
    return res.status(200).json(data);
  } catch (error) {
    console.error("Failed to fetch notes:", error);
    return res.status(500).json({
      error: "Failed to fetch notes",
    });
  }
}

export async function deleteNoteHandler(req, res) {
  const { id } = req.params;

  try {
    await deleteNote(Number(id));
    
    if (result.rowsAffected === 0) {
  return res.status(404).json({ error: "Note not found" });
}
    emitEvent("request_success: note_deleted", { route: `/notes/${id}` });
    return res.status(200).json({
      message: "Note deleted successfully",
    });
  } catch (error) {
    console.error("Delete failed:", error);
    emitEvent("request_error", {
        reason: "db_note_delete_failed",
      });
    return res.status(500).json({
      error: "Failed to delete note",
    });
  }
}

export async function updateNoteHandler(req, res) {
  const { id } = req.params;
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      error: "title and content are required",
    });
  }

  try {
    await updateNote(Number(id), title, content);

    return res.status(200).json({
      message: "Note updated successfully",
    });
  } catch (error) {
    console.error("Update failed:", error);
    return res.status(500).json({
      error: "Failed to update note",
    });
  }
}