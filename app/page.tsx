"use client";

import { useState, useEffect, useRef } from "react";

type Todo = {
  id: string;
  text: string;
  done: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [time, setTime] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("win2k-todos");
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
      localStorage.setItem("win2k-todos", JSON.stringify(todos));
    }
  }, [todos, mounted]);

  useEffect(() => {
    function tick() {
      const now = new Date();
      const h = now.getHours().toString().padStart(2, "0");
      const m = now.getMinutes().toString().padStart(2, "0");
      setTime(`${h}:${m}`);
    }
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  function addTodo() {
    const text = input.trim();
    if (!text) return;
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      done: false,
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
      setSelectedId(null);
    }, 150);
  }

  const doneCount = todos.filter((t) => t.done).length;
  const totalCount = todos.length;

  if (!mounted) return null;

  return (
    <main
      className="min-h-screen flex flex-col items-center justify-center p-4 pb-10"
      style={{ background: "#008080" }}
    >
      {/* Window */}
      <div
        className="win-raised flex flex-col"
        style={{ width: "480px", maxWidth: "100%", minHeight: "400px" }}
      >
        {/* Title Bar */}
        <div className="win-titlebar">
          <div className="flex items-center gap-1">
            {/* App icon placeholder */}
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <rect x="1" y="1" width="6" height="6" fill="#ff0000" />
              <rect x="9" y="1" width="6" height="6" fill="#00ff00" />
              <rect x="1" y="9" width="6" height="6" fill="#0000ff" />
              <rect x="9" y="9" width="6" height="6" fill="#ffff00" />
            </svg>
            <span>TODO リスト</span>
          </div>
          <div className="flex items-center">
            <button className="win-title-btn" aria-label="最小化" title="最小化">
              <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
                <rect x="0" y="6" width="8" height="2" fill="#000" />
              </svg>
            </button>
            <button className="win-title-btn" aria-label="最大化" title="最大化">
              <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
                <rect x="0" y="0" width="8" height="8" fill="none" stroke="#000" strokeWidth="1.5" />
                <rect x="0" y="0" width="8" height="2" fill="#000" />
              </svg>
            </button>
            <button className="win-title-btn close" aria-label="閉じる" title="閉じる" style={{ marginLeft: "2px" }}>
              <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
                <line x1="0" y1="0" x2="8" y2="8" stroke="#000" strokeWidth="1.5" />
                <line x1="8" y1="0" x2="0" y2="8" stroke="#000" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Menu Bar */}
        <div className="win-menubar">
          <span className="win-menu-item">
            <u>F</u>ile
          </span>
          <span className="win-menu-item">
            <u>E</u>dit
          </span>
          <span className="win-menu-item">
            <u>V</u>iew
          </span>
          <span className="win-menu-item">
            <u>H</u>elp
          </span>
        </div>

        {/* Content Area */}
        <div className="flex flex-col gap-0 p-3 flex-1" style={{ background: "#d4d0c8" }}>

          {/* Add Task section */}
          <fieldset
            className="win-raised mb-3"
            style={{ padding: "8px 10px", border: "none" }}
          >
            <legend
              style={{
                fontFamily: "Tahoma, Arial, sans-serif",
                fontSize: "11px",
                fontWeight: "bold",
                padding: "0 4px",
              }}
            >
              新規タスク
            </legend>
            <div className="flex items-center gap-2 mt-1">
              <label
                htmlFor="task-input"
                style={{ fontFamily: "Tahoma, Arial, sans-serif", fontSize: "11px", whiteSpace: "nowrap" }}
              >
                タスク名:
              </label>
              <input
                id="task-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addTodo()}
                placeholder="タスクを入力..."
                className="win-input flex-1"
                style={{ flex: 1 }}
              />
              <button
                onClick={addTodo}
                disabled={!input.trim()}
                className="win-btn"
                style={{ minWidth: "60px" }}
              >
                追加
              </button>
            </div>
          </fieldset>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-2">
            <span style={{ fontFamily: "Tahoma, Arial, sans-serif", fontSize: "11px", whiteSpace: "nowrap" }}>
              進捗:
            </span>
            <div className="win-progress-track flex-1">
              <div
                className="win-progress-fill"
                style={{
                  width: totalCount > 0 ? `${(doneCount / totalCount) * 100}%` : "0%",
                }}
              >
                {totalCount > 0 &&
                  Array.from({ length: Math.round((doneCount / totalCount) * 20) }).map((_, i) => (
                    <div key={i} className="win-progress-block" />
                  ))}
              </div>
            </div>
            <span style={{ fontFamily: "Tahoma, Arial, sans-serif", fontSize: "11px", whiteSpace: "nowrap" }}>
              {doneCount}/{totalCount}
            </span>
          </div>

          {/* Task List */}
          <div
            className="win-inset flex-1 overflow-y-auto"
            style={{ minHeight: "220px", background: "#ffffff" }}
            role="list"
            aria-label="タスク一覧"
          >
            {todos.length === 0 && (
              <div
                className="flex flex-col items-center justify-center h-full py-12"
                style={{
                  fontFamily: "Tahoma, Arial, sans-serif",
                  fontSize: "11px",
                  color: "#808080",
                }}
              >
                <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" style={{ marginBottom: "8px" }}>
                  <rect x="4" y="4" width="24" height="24" rx="0" fill="none" stroke="#c0c0c0" strokeWidth="2" />
                  <line x1="4" y1="10" x2="28" y2="10" stroke="#c0c0c0" strokeWidth="2" />
                  <rect x="8" y="14" width="4" height="4" fill="#c0c0c0" />
                  <rect x="14" y="15" width="10" height="2" fill="#c0c0c0" />
                  <rect x="8" y="20" width="4" height="4" fill="#c0c0c0" />
                  <rect x="14" y="21" width="8" height="2" fill="#c0c0c0" />
                </svg>
                タスクがありません
              </div>
            )}
            {todos.map((todo, i) => (
              <div
                key={todo.id}
                role="listitem"
                onClick={() => setSelectedId(todo.id)}
                className={`win-list-item flex items-center gap-2 px-2 py-1 cursor-default select-none ${
                  removingId === todo.id ? "animate-fade-out" : "animate-slide-in"
                } ${selectedId === todo.id ? "selected" : ""}`}
                style={{
                  borderBottom:
                    i < todos.length - 1 ? "1px solid #f0f0f0" : "none",
                  fontFamily: "Tahoma, Arial, sans-serif",
                  fontSize: "11px",
                  background: selectedId === todo.id ? "#0a246a" : "transparent",
                  color: selectedId === todo.id ? "#ffffff" : "#000000",
                }}
              >
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={`「${todo.text}」を完了にする`}
                />
                {/* Icon */}
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style={{ flexShrink: 0 }}>
                  <rect x="2" y="1" width="12" height="14" rx="0"
                    fill={todo.done ? "#c0c0c0" : "#ffffff"}
                    stroke={selectedId === todo.id ? "#ffffff" : "#808080"}
                    strokeWidth="1"
                  />
                  <line x1="4" y1="5" x2="12" y2="5" stroke={selectedId === todo.id ? "#aaaaff" : "#000080"} strokeWidth="1" />
                  <line x1="4" y1="7" x2="10" y2="7" stroke={selectedId === todo.id ? "#aaaaff" : "#000080"} strokeWidth="1" />
                  <line x1="4" y1="9" x2="11" y2="9" stroke={selectedId === todo.id ? "#aaaaff" : "#000080"} strokeWidth="1" />
                </svg>
                <span
                  style={{
                    flex: 1,
                    textDecoration: todo.done ? "line-through" : "none",
                    color: todo.done
                      ? (selectedId === todo.id ? "#aaaaff" : "#808080")
                      : (selectedId === todo.id ? "#ffffff" : "#000000"),
                  }}
                >
                  {todo.text}
                </span>
                {todo.done && (
                  <span
                    style={{
                      fontSize: "10px",
                      color: selectedId === todo.id ? "#aaaaff" : "#008000",
                      whiteSpace: "nowrap",
                    }}
                  >
                    完了
                  </span>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteTodo(todo.id);
                  }}
                  aria-label={`「${todo.text}」を削除する`}
                  className="win-btn"
                  style={{
                    minWidth: "unset",
                    padding: "1px 6px",
                    fontSize: "10px",
                    color: selectedId === todo.id ? "#000" : "#000",
                  }}
                >
                  削除
                </button>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex justify-end gap-2 mt-3">
            <button
              className="win-btn"
              onClick={() => {
                if (selectedId) toggleTodo(selectedId);
              }}
              disabled={!selectedId}
            >
              完了切替
            </button>
            <button
              className="win-btn"
              onClick={() => {
                if (selectedId) deleteTodo(selectedId);
              }}
              disabled={!selectedId}
            >
              削除
            </button>
            <button
              className="win-btn"
              onClick={() => {
                setTodos([]);
                setSelectedId(null);
              }}
              disabled={todos.length === 0}
            >
              全て削除
            </button>
          </div>
        </div>

        {/* Status Bar */}
        <div className="win-statusbar">
          <div className="win-statusbar-panel" style={{ flex: 1 }}>
            {totalCount > 0
              ? `${totalCount} 件のタスク、${doneCount} 件完了`
              : "タスクなし"}
          </div>
          <div className="win-statusbar-panel">
            {totalCount > 0
              ? `完了率: ${Math.round((doneCount / totalCount) * 100)}%`
              : "0%"}
          </div>
        </div>
      </div>

      {/* Taskbar */}
      <div className="win-taskbar">
        {/* Start button */}
        <button className="win-start-btn" aria-label="スタート">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <rect x="0" y="0" width="7" height="7" fill="#ff0000" />
            <rect x="9" y="0" width="7" height="7" fill="#00ff00" />
            <rect x="0" y="9" width="7" height="7" fill="#0000ff" />
            <rect x="9" y="9" width="7" height="7" fill="#ffff00" />
          </svg>
          スタート
        </button>

        {/* Divider */}
        <div style={{ width: "2px", height: "22px", borderLeft: "1px solid #808080", borderRight: "1px solid #fff" }} />

        {/* Active window button */}
        <button
          className="win-btn"
          style={{
            minWidth: "120px",
            textAlign: "left",
            borderTop: "2px solid #808080",
            borderLeft: "2px solid #808080",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "11px",
            overflow: "hidden",
          }}
          aria-pressed="true"
        >
          <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true" style={{ flexShrink: 0 }}>
            <rect x="0" y="0" width="7" height="7" fill="#ff0000" />
            <rect x="9" y="0" width="7" height="7" fill="#00ff00" />
            <rect x="0" y="9" width="7" height="7" fill="#0000ff" />
            <rect x="9" y="9" width="7" height="7" fill="#ffff00" />
          </svg>
          TODO リスト
        </button>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* System tray */}
        <div
          className="win-inset flex items-center px-2 gap-1"
          style={{ height: "22px", fontSize: "11px" }}
        >
          {/* Speaker icon */}
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <polygon points="1,5 4,5 7,2 7,12 4,9 1,9" fill="#000" />
            <path d="M9,4 Q12,7 9,10" fill="none" stroke="#000" strokeWidth="1.5" />
          </svg>
          {/* Time */}
          <span style={{ fontFamily: "Tahoma, Arial, sans-serif", fontSize: "11px", minWidth: "32px" }}>
            {time}
          </span>
        </div>
      </div>
    </main>
  );
}
