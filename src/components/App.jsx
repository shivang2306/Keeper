import React, { useRef, useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import notes from "../notes";
import AddIcon from "@mui/icons-material/Add";
import { Fab, Zoom } from "@mui/material";

function App() {
  const [noteList, setNoteList] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : notes;
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const nextNoteKey = useRef(
    noteList.reduce((max, note) => Math.max(max, note.key + 1), 0)
  );

  // Save notes whenever noteList changes
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(noteList));
  }, [noteList]);

  function addNote(event) {
    event.preventDefault();

    if (!title.trim() && !content.trim()) {
      return;
    }

    const newNote = {
      key: nextNoteKey.current++,
      title: title.trim(),
      content: content.trim()
    };

    setNoteList((currentNotes) => [...currentNotes, newNote]);

    setTitle("");
    setContent("");
  }

  function deleteNote(key) {
    setNoteList((currentNotes) =>
      currentNotes.filter((note) => note.key !== key)
    );
  }

  return (
    <div>
      <Header />

      <form className="create-note" onSubmit={addNote}>
        <input
          aria-label="Note title"
          placeholder="Title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <textarea
          aria-label="Note content"
          placeholder="Take a note..."
          rows="3"
          value={content}
          onChange={(event) => setContent(event.target.value)}
        />
        <Zoom in={true} >
        <Fab type="submit">
          <AddIcon />
        </Fab>
        </ Zoom >
      </form>

      {noteList.map((noteItem) => (
        <Note
          key={noteItem.key}
          title={noteItem.title}
          content={noteItem.content}
          onDelete={() => deleteNote(noteItem.key)}
        />
      ))}

      <Footer />
    </div>
  );
}

export default App;