import TodoItem from "./TodoItem";

function TodoList({ todos }) {
  if (todos.length === 0) {
    return (
      <div className="todo-list">
        <p className="text-gray-500 text-center py-8">
          No todos yet. Add one above to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export default TodoList;
