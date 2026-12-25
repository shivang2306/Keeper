import React from "react";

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
        Delete
      </button>
    </div>
  );
}

export default Note;

