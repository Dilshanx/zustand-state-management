
"use client";

import { useTodoStore } from "@/lib/todo-store";
import { useEffect, useState } from "react";

export default function TodoStats() {
  const [mounted, setMounted] = useState(false);
  const stats = useTodoStore((state) => state.getTodoStats);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className='mb-4 text-center'>
        <div className='inline-flex items-center gap-4 px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-600'>
          <span>📋 Total: 0</span>
          <span>⏳ Active: 0</span>
          <span>✅ Completed: 0</span>
        </div>
      </div>
    );
  }

  return (
    <div className='mb-4 text-center'>
      <div className='inline-flex items-center gap-4 px-4 py-2 bg-gray-100 rounded-lg text-sm text-gray-600'>
        <span>📋 Total: {stats.total}</span>
        <span>⏳ Active: {stats.pending}</span>
        <span>✅ Completed: {stats.completed}</span>
      </div>
    </div>
  );
}
