"use client";
import { useTodoStore } from "@/lib/todo-store";
import { useState } from "react";
export default function AddTodoForm() {
  const [input, setInput] = useState("");
  const addTodo = useTodoStore((state) => state.addTodo);

  const handleSubmit = () => {
    if (input.trim()) {
      addTodo(input);
      setInput("");
    }
  };

  return (
    <div className='mb-6 flex gap-2'>
      <input
        type='text'
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder='Add a new todo'
        className='w-full rounded border border-gray-300 bg-gray-50 p-2 text-gray-900 focus:border-blue-500 focus:ring-blue-500'
      />
      <button
        onClick={handleSubmit}
        className='rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600'
      >
        Add
      </button>
    </div>
  );
}
