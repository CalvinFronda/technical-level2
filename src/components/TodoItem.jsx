function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div
      className={`todo-item flex items-center justify-between p-3 border rounded-lg mb-2 ${
        todo.completed
          ? "bg-green-50 border-green-200"
          : "bg-white border-gray-200"
      }`}
    >
      <span
        onClick={() => onToggle(todo.id)}
        className={`todo-text flex-1 cursor-pointer ${
          todo.completed ? "line-through text-gray-500" : "text-gray-800"
        } hover:text-blue-600 transition-colors`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => onDelete(todo.id)}
        className="delete-button ml-4 px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
