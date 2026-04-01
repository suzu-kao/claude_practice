"use client";

import { useState, useEffect, useRef } from "react";

type Todo = {
  id: string;
  text: string;
  done: boolean;
  emoji: string;
};

const EMOJIS = ["🌸", "🌟", "🎀", "🍓", "🦋", "🌈", "💕", "🌺", "✨", "🍰"];

function pickEmoji() {
  return EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("kawaii-todos");
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch {
        setTodos([]);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("kawaii-todos", JSON.stringify(todos));
    }
  }, [todos, mounted]);

  function addTodo() {
    const text = input.trim();
    if (!text) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      done: false,
      emoji: pickEmoji(),
    };
    setTodos((prev) => [newTodo, ...prev]);
    setInput("");
    inputRef.current?.focus();
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id: string) {
    setRemovingId(id);
    setTimeout(() => {
      setTodos((prev) => prev.filter((t) => t.id !== id));
      setRemovingId(null);
    }, 200);
  }

  const doneCount = todos.filter((t) => t.done).length;
  const totalCount = todos.length;
  const allDone = totalCount > 0 && doneCount === totalCount;

  if (!mounted) return null;

  return (
    <main
      className="min-h-screen flex flex-col items-center py-12 px-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #fdf6ff 0%, #fce7f3 50%, #ede9fe 100%)",
      }}
    >
      {/* Floating decorations */}
      <span
        className="absolute top-6 left-8 text-3xl select-none pointer-events-none"
        style={{ animation: "float 3s ease-in-out infinite", animationDelay: "0s" }}
        aria-hidden
      >
        🌸
      </span>
      <span
        className="absolute top-10 right-10 text-2xl select-none pointer-events-none"
        style={{ animation: "float 3s ease-in-out infinite", animationDelay: "1s" }}
        aria-hidden
      >
        ✨
      </span>
      <span
        className="absolute top-28 left-16 text-xl select-none pointer-events-none"
        style={{ animation: "float 3s ease-in-out infinite", animationDelay: "2s" }}
        aria-hidden
      >
        💕
      </span>
      <span
        className="absolute bottom-16 right-12 text-3xl select-none pointer-events-none"
        style={{ animation: "float 3s ease-in-out infinite", animationDelay: "0.5s" }}
        aria-hidden
      >
        🎀
      </span>
      <span
        className="absolute bottom-24 left-10 text-2xl select-none pointer-events-none"
        style={{ animation: "float 3s ease-in-out infinite", animationDelay: "1.5s" }}
        aria-hidden
      >
        🦋
      </span>

      <div className="w-full max-w-md relative z-10">
        {/* Header */}
        <header className="text-center mb-8">
          <div
            className="text-5xl mb-3 select-none"
            style={{ animation: "float 3s ease-in-out infinite" }}
          >
            🌸
          </div>
          <h1
            className="text-3xl font-bold"
            style={{ color: "#9333ea", textShadow: "0 2px 8px rgba(147,51,234,0.15)" }}
          >
            TODOリスト
          </h1>
          <p className="text-sm mt-1" style={{ color: "#a78bfa" }}>
            今日もがんばろう！
          </p>
        </header>

        {/* Progress */}
        {totalCount > 0 && (
          <div className="mb-5 bg-white/70 rounded-2xl px-5 py-3 shadow-sm backdrop-blur-sm">
            <div
              className="flex justify-between text-xs mb-2"
              style={{ color: "#a78bfa" }}
            >
              <span>進捗</span>
              <span>
                {doneCount} / {totalCount} 完了{" "}
                {allDone ? "🎉" : ""}
              </span>
            </div>
            <div
              className="h-3 rounded-full overflow-hidden"
              style={{ background: "#f3e8ff" }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(doneCount / totalCount) * 100}%`,
                  background: "linear-gradient(90deg, #f9a8d4, #c084fc)",
                }}
              />
            </div>
          </div>
        )}

        {/* Input */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-5 mb-5 border border-purple-100">
          <div className="flex gap-3">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="タスクを入力してね ✏️"
              className="flex-1 rounded-2xl px-4 py-3 text-sm outline-none border-2 transition-all duration-200"
              style={{
                borderColor: input ? "#c084fc" : "#e9d5ff",
                background: "#faf5ff",
                color: "#4a3f5c",
              }}
            />
            <button
              onClick={addTodo}
              disabled={!input.trim()}
              className="rounded-2xl px-5 py-3 text-white font-bold text-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              style={{
                background: input.trim()
                  ? "linear-gradient(135deg, #f472b6, #a855f7)"
                  : "#e9d5ff",
                boxShadow: input.trim()
                  ? "0 4px 15px rgba(168,85,247,0.3)"
                  : "none",
              }}
            >
              追加
            </button>
          </div>
        </div>

        {/* Todo list */}
        <ul className="flex flex-col gap-3 list-none p-0 m-0">
          {todos.length === 0 && (
            <li className="text-center py-12 bg-white/60 rounded-3xl backdrop-blur-sm border border-purple-100">
              <div className="text-5xl mb-3">🌼</div>
              <p style={{ color: "#c4b5fd" }} className="text-sm">
                タスクを追加してみよう！
              </p>
            </li>
          )}

          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-sm border transition-all duration-200 group ${
                removingId === todo.id ? "animate-fade-out" : "animate-slide-in"
              }`}
              style={{
                borderColor: todo.done ? "#e9d5ff" : "#fce7f3",
                opacity: todo.done ? 0.75 : 1,
              }}
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                aria-label={`「${todo.text}」を完了にする`}
              />
              <span className="text-lg select-none" aria-hidden>
                {todo.emoji}
              </span>
              <span
                className="flex-1 text-sm leading-snug transition-all duration-200"
                style={{
                  color: todo.done ? "#c4b5fd" : "#4a3f5c",
                  textDecoration: todo.done ? "line-through" : "none",
                }}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                aria-label={`「${todo.text}」を削除する`}
                className="text-lg opacity-0 group-hover:opacity-100 hover:scale-110 active:scale-90 transition-all duration-200 ml-1 leading-none"
                title="削除"
              >
                🗑️
              </button>
            </li>
          ))}
        </ul>

        {todos.length > 0 && (
          <p className="text-center mt-6 text-xs" style={{ color: "#c4b5fd" }}>
            ✅ チェックで完了　🗑️ ホバーで削除ボタンが出るよ
          </p>
        )}
      </div>
    </main>
  );
}
