import { useState, useEffect } from "react";

const CATEGORIES = [
  { label: "Kitchen", emoji: "🍳", color: "#e8734a" },
  { label: "Bathroom", emoji: "🚿", color: "#4a9fe8" },
  { label: "Living Room", emoji: "🛋️", color: "#9b6fd4" },
  { label: "Bedroom", emoji: "🛏️", color: "#e8b84a" },
  { label: "Outdoor", emoji: "🌿", color: "#4ac97e" },
  { label: "Errands", emoji: "🛒", color: "#e84a7a" },
];

const STARTER_TASKS = [
  { id: 1, text: "Wipe down countertops", category: "Kitchen", done: false },
  { id: 2, text: "Take out trash", category: "Kitchen", done: false },
  { id: 3, text: "Scrub toilet & sink", category: "Bathroom", done: false },
  { id: 4, text: "Vacuum living room", category: "Living Room", done: false },
  { id: 5, text: "Change bed sheets", category: "Bedroom", done: false },
];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("household-tasks");
      return saved ? JSON.parse(saved) : STARTER_TASKS;
    } catch { return STARTER_TASKS; }
  });
  const [input, setInput] = useState("");
  const [selectedCat, setSelectedCat] = useState("Kitchen");
  const [filter, setFilter] = useState("All");
  const [nextId, setNextId] = useState(100);

  useEffect(() => {
    localStorage.setItem("household-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: nextId, text: input.trim(), category: selectedCat, done: false }]);
    setNextId(nextId + 1);
    setInput("");
  };

  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const filtered = tasks.filter(t => {
    if (filter === "All") return true;
    if (filter === "Done") return t.done;
    if (filter === "Active") return !t.done;
    return t.category === filter;
  });

  const done = tasks.filter(t => t.done).length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const getCatColor = (label) => CATEGORIES.find(c => c.label === label)?.color || "#888";
  const getCatEmoji = (label) => CATEGORIES.find(c => c.label === label)?.emoji || "📋";

  return (
    <div style={{
      minHeight: "100vh", background: "#0e0e12",
      fontFamily: "'DM Mono', monospace", padding: "2rem 1rem",
      display: "flex", justifyContent: "center",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Fraunces:ital,wght@0,300;0,700;1,300&display=swap');
        * { box-sizing: border-box; }
        ::placeholder { color: #555; }
        .task-row:hover .del-btn { opacity: 1 !important; }
        .task-row { transition: background 0.15s; }
        .task-row:hover { background: rgba(255,255,255,0.04) !important; }
        .filter-btn:hover { border-color: #fff !important; color: #fff !important; }
        .add-btn:hover { background: #fff !important; color: #0e0e12 !important; }
        input:focus, select:focus { outline: none; border-color: #fff !important; }
        .progress-fill { transition: width 0.5s cubic-bezier(0.4,0,0.2,1); }
      `}</style>

      <div style={{ width: "100%", maxWidth: 560 }}>
        <div style={{ marginBottom: "2.5rem" }}>
          <p style={{ color: "#555", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>household / personal</p>
          <h1 style={{ fontFamily: "Fraunces, serif", fontWeight: 700, fontSize: "clamp(2rem, 6vw, 3rem)", color: "#f5f5f0", margin: 0, lineHeight: 1 }}>
            My Tasks
          </h1>
          <p style={{ color: "#555", fontSize: 13, marginTop: 8 }}>{done} of {tasks.length} complete</p>
          <div style={{ height: 3, background: "#222", borderRadius: 99, marginTop: 12, overflow: "hidden" }}>
            <div className="progress-fill" style={{ height: "100%", width: `${pct}%`, background: "linear-gradient(90deg, #e8734a, #e8b84a)", borderRadius: 99 }} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: "1.5rem" }}>
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTask()}
            placeholder="New task..."
            style={{
              flex: 1, background: "transparent", border: "1px solid #2a2a2a",
              borderRadius: 6, color: "#f5f5f0", padding: "10px 14px", fontSize: 13,
              fontFamily: "inherit", transition: "border-color 0.2s"
            }}
          />
          <select
            value={selectedCat}
            onChange={e => setSelectedCat(e.target.value)}
            style={{
              background: "#1a1a1f", border: "1px solid #2a2a2a", borderRadius: 6,
              color: "#f5f5f0", padding: "10px", fontSize: 13, fontFamily: "inherit", cursor: "pointer"
            }}
          >
            {CATEGORIES.map(c => <option key={c.label}>{c.label}</option>)}
          </select>
          <button className="add-btn" onClick={addTask} style={{
            background: "transparent", border: "1px solid #f5f5f0", color: "#f5f5f0",
            borderRadius: 6, padding: "10px 16px", fontSize: 13, cursor: "pointer",
            fontFamily: "inherit", transition: "all 0.15s"
          }}>+ Add</button>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: "1.5rem" }}>
          {["All", "Active", "Done", ...CATEGORIES.map(c => c.label)].map(f => (
            <button key={f} className="filter-btn" onClick={() => setFilter(f)} style={{
              background: "transparent",
              border: `1px solid ${filter === f ? "#f5f5f0" : "#2a2a2a"}`,
              color: filter === f ? "#f5f5f0" : "#555",
              borderRadius: 99, padding: "4px 12px", fontSize: 11,
              cursor: "pointer", fontFamily: "inherit",
              letterSpacing: 1, textTransform: "uppercase", transition: "all 0.15s"
            }}>
              {CATEGORIES.find(c => c.label === f)?.emoji} {f}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {filtered.length === 0 && (
            <p style={{ color: "#444", textAlign: "center", padding: "2rem 0", fontSize: 13 }}>No tasks here yet.</p>
          )}
          {filtered.map(task => (
            <div key={task.id} className="task-row" style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "12px 10px", borderRadius: 8, cursor: "pointer",
            }} onClick={() => toggleTask(task.id)}>
              <div style={{
                width: 18, height: 18, borderRadius: 4, flexShrink: 0,
                border: `1.5px solid ${task.done ? getCatColor(task.category) : "#333"}`,
                background: task.done ? getCatColor(task.category) : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.2s"
              }}>
                {task.done && <span style={{ color: "#fff", fontSize: 10, fontWeight: "bold" }}>✓</span>}
              </div>
              <span style={{ fontSize: 14 }}>{getCatEmoji(task.category)}</span>
              <span style={{
                flex: 1, fontSize: 14, color: task.done ? "#444" : "#d0d0c8",
                textDecoration: task.done ? "line-through" : "none", transition: "all 0.2s", letterSpacing: 0.2
              }}>{task.text}</span>
              <span style={{ fontSize: 10, color: getCatColor(task.category), letterSpacing: 1, textTransform: "uppercase", opacity: 0.7 }}>{task.category}</span>
              <button className="del-btn" onClick={e => { e.stopPropagation(); deleteTask(task.id); }} style={{
                background: "none", border: "none", color: "#444", cursor: "pointer",
                fontSize: 16, lineHeight: 1, padding: 0, opacity: 0, transition: "opacity 0.15s"
              }}>×</button>
            </div>
          ))}
        </div>

        {done > 0 && (
          <div style={{ marginTop: "1.5rem", textAlign: "right" }}>
            <button onClick={() => setTasks(tasks.filter(t => !t.done))} style={{
              background: "none", border: "none", color: "#444", fontSize: 11,
              cursor: "pointer", fontFamily: "inherit", letterSpacing: 1,
              textTransform: "uppercase", textDecoration: "underline"
            }}>Clear completed ({done})</button>
          </div>
        )}
      </div>
    </div>
  );
}
