import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  // Each todo should have: { id, text, completed }
  function addTodo(text) {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  }

  // TODO: Implement toggleTodo function

  // TODO: Implement deleteTodo function

  return (
    <div className="app max-w-2xl mx-auto p-6 bg-white min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Todo List
      </h1>
      <TodoStats todos={todos} />
      <TodoForm
        onAddTodo={addTodo}
        /* TODO: Pass addTodo function */
      />
      <TodoList
        todos={todos}
        /* TODO: Pass toggleTodo and deleteTodo */
      />
    </div>
  );
}

export default App;
