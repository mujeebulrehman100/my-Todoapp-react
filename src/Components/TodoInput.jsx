import React, { useState } from 'react'

function TodoInput({ addTodo }) {

  const [input, setInput] = useState("");

  const handleAdd = () => {
    addTodo(input);
    setInput("");
  }

  return (
    <div className="todo-input">

      <input
        type="text"
        className="input-field"
        placeholder="Enter Todo"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button className="add-btn" onClick={handleAdd}>Add</button>

    </div>
  )
}

export default TodoInput