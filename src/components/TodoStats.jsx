function TodoStats({ todos }) {
  // TODO: Calculate total todos
  // TODO: Calculate completed todos
  // TODO: Calculate remaining todos

  return (
    <div className="todo-stats bg-gray-100 p-4 rounded-lg mb-6">
      <div className="flex justify-between text-sm">
        <p>
          <span className="font-semibold">Total:</span>
        </p>
        <p>
          <span className="font-semibold">Completed:</span>
        </p>
        <p>
          <span className="font-semibold">Remaining:</span>
        </p>
      </div>
    </div>
  );
}

export default TodoStats;
