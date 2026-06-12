import React, { useState, useEffect, useMemo } from "react";
import { Plus, Trash2, Flame, Check, X, TrendingUp, Calendar } from "lucide-react";

const COLORS = ["#7F77DD", "#1D9E75", "#D85A30", "#D4537E", "#378ADD", "#BA7517"];
const todayStr = () => new Date().toISOString().slice(0, 10);

function dateRange(days) {
  const out = [];
  const d = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const dt = new Date(d);
    dt.setDate(d.getDate() - i);
    out.push(dt.toISOString().slice(0, 10));
  }
  return out;
}

function computeStreak(log) {
  let streak = 0;
  let d = new Date();
  while (true) {
    const key = d.toISOString().slice(0, 10);
    if (log[key]) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      // allow today to be unmarked yet without breaking streak
      if (key === todayStr() && streak === 0) {
        d.setDate(d.getDate() - 1);
        continue;
      }
      break;
    }
  }
  return streak;
}

export default function HabitTracker() {
  const [habits, setHabits] = useState(() => {
    try {
      const raw = localStorage.getItem("habit-tracker-data");
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return [
      { id: 1, name: "Drink water", color: COLORS[0], log: {} },
      { id: 2, name: "Read 20 min", color: COLORS[1], log: {} },
      { id: 3, name: "Exercise", color: COLORS[2], log: {} },
    ];
  });
  const [newHabit, setNewHabit] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("habit-tracker-data", JSON.stringify(habits));
    } catch (e) {}
  }, [habits]);

  const today = todayStr();
  const last30 = useMemo(() => dateRange(30), []);

  const addHabit = () => {
    const name = newHabit.trim();
    if (!name) return;
    const color = COLORS[habits.length % COLORS.length];
    setHabits([...habits, { id: Date.now(), name, color, log: {} }]);
    setNewHabit("");
  };

  const removeHabit = (id) => setHabits(habits.filter((h) => h.id !== id));

  const toggleToday = (id) => {
    setHabits(
      habits.map((h) =>
        h.id === id
          ? { ...h, log: { ...h.log, [today]: !h.log[today] } }
          : h
      )
    );
  };

  const completedToday = habits.filter((h) => h.log[today]).length;
  const totalHabits = habits.length;
  const pct = totalHabits ? Math.round((completedToday / totalHabits) * 100) : 0;

  return (
    <div style={{ maxWidth: 420, margin: "0 auto", fontFamily: "sans-serif", padding: 16 }}>
      <h1 style={{ fontSize: 22, fontWeight: 500, marginBottom: 4 }}>Habit tracker</h1>
      <p style={{ fontSize: 13, color: "#888780", marginBottom: 20 }}>
        {new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}
      </p>

      {/* Summary card */}
      <div
        style={{
          background: "#F1EFE8",
          borderRadius: 12,
          padding: "1rem",
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <p style={{ fontSize: 13, color: "#5F5E5A", margin: 0 }}>Today's progress</p>
          <p style={{ fontSize: 24, fontWeight: 500, margin: "4px 0 0" }}>
            {completedToday}/{totalHabits} <span style={{ fontSize: 14, color: "#5F5E5A" }}>({pct}%)</span>
          </p>
        </div>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: `conic-gradient(#1D9E75 ${pct * 3.6}deg, #D3D1C7 0deg)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "#F1EFE8",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 500,
            }}
          >
            {pct}%
          </div>
        </div>
      </div>

      {/* Add habit */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        <input
          type="text"
          placeholder="New habit (e.g. Meditate)"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addHabit()}
          style={{
            flex: 1,
            padding: "8px 12px",
            borderRadius: 8,
            border: "0.5px solid #B4B2A9",
            fontSize: 14,
          }}
        />
        <button
          onClick={addHabit}
          style={{
            padding: "8px 14px",
            borderRadius: 8,
            border: "0.5px solid #B4B2A9",
            background: "white",
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
          }}
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Habit list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {habits.map((h) => {
          const streak = computeStreak(h.log);
          const done = !!h.log[today];
          return (
            <div
              key={h.id}
              style={{
                background: "white",
                border: "0.5px solid #D3D1C7",
                borderRadius: 12,
                padding: "12px 14px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: h.color }} />
                  <span style={{ fontSize: 15, fontWeight: 500 }}>{h.name}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {streak > 0 && (
                    <span style={{ fontSize: 12, color: "#854F0B", display: "flex", alignItems: "center", gap: 2 }}>
                      <Flame size={14} /> {streak}
                    </span>
                  )}
                  <button
                    onClick={() => toggleToday(h.id)}
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: "50%",
                      border: `1.5px solid ${done ? h.color : "#D3D1C7"}`,
                      background: done ? h.color : "white",
                      color: done ? "white" : "#888780",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    {done ? <Check size={16} /> : null}
                  </button>
                  <button
                    onClick={() => removeHabit(h.id)}
                    style={{ border: "none", background: "none", cursor: "pointer", color: "#B4B2A9" }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              {/* 30-day heatmap row */}
              <div style={{ display: "flex", gap: 3 }}>
                {last30.map((d) => (
                  <div
                    key={d}
                    title={d}
                    style={{
                      flex: 1,
                      height: 16,
                      borderRadius: 3,
                      background: h.log[d] ? h.color : "#EFEDE5",
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}
        {habits.length === 0 && (
          <p style={{ fontSize: 13, color: "#888780", textAlign: "center" }}>
            No habits yet — add one above to get started.
          </p>
        )}
      </div>
    </div>
  );
}
