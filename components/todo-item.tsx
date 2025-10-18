"use client";
import { useTodoStore } from "@/lib/todo-store";
import { Todo } from "@/types/todo";
import { useState } from "react";

type TodoItemProps = {
  todo: Todo;
};

export default function TodoItem({ todo }: TodoItemProps) {
  const deleteTodo = useTodoStore((state) => state.deleteTodo);
  const toggleTodo = useTodoStore((state) => state.toggleTodo);
  const updateTodo = useTodoStore((state) => state.updateTodo);

  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);

  const handleSaveEdit = () => {
    updateTodo(todo.id, editedText);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedText(todo.text);
    setIsEditing(false);
  };

  return (
    <div
      className={`flex items-center gap-3 p-3 border rounded-lg ${
        todo.completed
          ? "bg-gray-50 border-gray-200"
          : "bg-white border-gray-300"
      }`}
    >
      <input
        type='checkbox'
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        readOnly
        className='h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded'
      />
      <div className='flex-1'>
        {isEditing ? (
          <input
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSaveEdit()}
            className='w-full px-2 py-1 border rounded'
            autoFocus
          />
        ) : (
          <span
            className={`flex-1 text-gray-800 ${
              todo.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* action button */}
      <div className='flex gap-1'>
        {isEditing ? (
          <>
            <button onClick={handleSaveEdit} className='p-1 hover:bg-red-100'>
              ✅
            </button>
            <button
              onClick={handleCancelEdit}
              className='p-1 hover:bg-blue-100'
            >
              ❎
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className='p-1 hover:bg-red-100'
            >
              📝
            </button>
            <button
              onClick={() => deleteTodo(todo.id)}
              className='p-1 hover:bg-blue-100'
            >
              ❎
            </button>
          </>
        )}
      </div>
    </div>
  );
}
