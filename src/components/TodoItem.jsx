import { useState, useContext } from 'react';
import { TodoContext } from '../contexts/TodoContext';

export default function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useContext(TodoContext);

    const [isEditing, setIsEditing] = useState(false);
    const [newText, setNewText] = useState(todo.text);

    const handleEditSubmit = (e) => {
        e.preventDefault();
        if (!newText.trim()) return;

        editTodo(todo.id, newText.trim());
        setIsEditing(false);
    }

    return (
        <li className="todo-item">
            {isEditing ? (
                <form onSubmit={handleEditSubmit} className="edit-form">
                  <input
                    type="text"
                    value={newText}
                    onChange={(e) => setNewText(e.target.value)}
                    autoFocus
                  />
                    <button type="submit">Save</button>
                </form>
              ) : (
                <>
                <span 
                  className={`todo-text ${todo.completed ? 'completed' : ""}`}
                  onClick={() => toggleTodo(todo.id)}
                >
                    {todo.text}
                  </span>

            <div className="actions">
              <button onClick={() => setIsEditing(true)}>Edit</button>
              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            </div>
          </>
        )}
      </li>
    );
}