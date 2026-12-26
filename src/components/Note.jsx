import React from "react";
import DeleteIcon from "@mui/icons-material/Delete";
function Note({ title, content, onDelete }) {
  return (
    <div className="note">
      <h1>{title}</h1>
      <p>{content}</p>
      <button
        type="button"
        onClick={onDelete}
        aria-label={`Delete ${title || "note"}`}
      >
      <DeleteIcon />
      </button>
    </div>
  );
}

export default Note;

