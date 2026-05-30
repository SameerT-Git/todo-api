"use client"; // This tells Next.js this screen is interactive

import { useState, useEffect } from "react";

// 1. THE DESCRIPTION: This tells the computer what a "Todo" looks like
interface Todo {
  id: number;
  task: string;
  completed: boolean;
}

export default function TodoApp() {
  // 2. THE MEMORY BOXES (State)
  const [todos, setTodos] = useState<Todo[]>([]); // To remember the whole list
  const [input, setInput] = useState("");         // To remember what you are typing

  // 3. THE STARTUP RULE: Runs once when the page opens
  useEffect(() => {
    fetch("/api/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data)); // Save the data from API into memory
  }, []);

  // 4. THE ADD FUNCTION (CREATE)
  const addTask = async () => {
    if (!input) return; // Don't add if the box is empty

    const response = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task: input }), // Send your text to the API
    });

    const newItem = await response.json();
    setTodos([...todos, newItem]); // Add the new item to our "Memory Box"
    setInput(""); // Clear the typing box
  };

  // 5. THE DELETE FUNCTION (DELETE)
  const deleteTask = async (id: number) => {
    await fetch(`/api/todos?id=${id}`, { method: "DELETE" });
    
    // Filter means: "Keep everything EXCEPT the one with this ID"
    const updatedList = todos.filter((t) => t.id !== id);
    setTodos(updatedList); 
  };

  // 6. THE SCREEN (What the user sees)
  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>My To-Do API List</h1>
      
      {/* Input Box */}
      <input 
        style={{ padding: "8px", marginRight: "10px" }}
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Enter a task..."
      />
      <button onClick={addTask} style={{ padding: "8px 15px", cursor: "pointer" }}>
        Add Task
      </button>

      {/* The List */}
      <ul style={{ marginTop: "20px" }}>
        {todos.map((todo) => (
          <li key={todo.id} style={{ marginBottom: "10px" }}>
            {todo.task} 
            <button 
              onClick={() => deleteTask(todo.id)} 
              style={{ marginLeft: '15px', color: 'red', cursor: "pointer" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}