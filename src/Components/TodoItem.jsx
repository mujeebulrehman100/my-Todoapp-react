import React, { useState } from 'react'

function TodoItem({ todo, deleteTodo, toggleComplete, editTodo }) {

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    editTodo(todo.id, editText);
    setIsEditing(false);
  };

  return (
    <div className="todo-item">

      <input
        type="checkbox"
        className="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />

      {isEditing ? (
        <input
          type="text"
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
        />
      ) : (
        <span className={`todo-text ${todo.completed ? "done" : ""}`}>
          {todo.text}
        </span>
      )}

      <div className="btn-group">
        {isEditing ? (
          <button className="save-btn" onClick={handleSave}>Save</button>
        ) : (
          <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
        )}

        <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>

    </div>
  )
}

export default TodoItem