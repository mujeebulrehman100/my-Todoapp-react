import React from 'react'
import TodoItem from './TodoItem'

function TodoList({ todos, deleteTodo, toggleComplete, editTodo }) {
  return (
    <div className="todo-list">

      {todos.length === 0 && <p className="empty-msg">No Todos Yet</p>}

      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
          editTodo={editTodo}
        />
      ))}

    </div>
  )
}

export default TodoList