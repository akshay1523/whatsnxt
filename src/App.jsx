import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function generateSuggestion(goal, time, energy) {
  const trimmedGoal = goal.trim() || "your goal";

  if (!goal.trim()) {
    return "Start by writing a clear, specific goal above. Once you do, I'll tell you exactly what to do next.";
  }

  if (energy === "High") {
    if (time === "15 mins") return `For ${trimmedGoal}, pick ONE tiny subtask you can finish in 10 minutes and do it now without researching anything else.`;
    if (time === "30 mins") return `For ${trimmedGoal}, spend 5 minutes outlining what "done" looks like, then spend 25 minutes doing the first piece with zero multitasking.`;
    if (time === "1 hour") return `For ${trimmedGoal}, work in two 25-minute deep-focus blocks with a 5-minute break. No tabs, no notifications.`;
    if (time === "2 hours") return `For ${trimmedGoal}, plan a sprint: 10 mins planning, 3 x 30-min deep-work blocks, short breaks between. Aim to produce something tangible.`;
  }

  if (energy === "Medium") {
    if (time === "15 mins") return `For ${trimmedGoal}, list the next 3 concrete steps. Pick the EASIEST one and start it right now.`;
    if (time === "30 mins") return `For ${trimmedGoal}, spend 10 minutes reading one solid resource, then 20 minutes applying one idea from it.`;
    if (time === "1 hour") return `For ${trimmedGoal}, break the work into three 15-minute chunks. In each chunk, focus on a single small deliverable.`;
    if (time === "2 hours") return `For ${trimmedGoal}, map out a mini-roadmap in 15 minutes, then use the remaining time to complete the very first step.`;
  }

  if (energy === "Low") {
    if (time === "15 mins") return `For ${trimmedGoal}, do an ultra-low-effort step: tidy your workspace, bookmark 2-3 resources, or organize folders.`;
    if (time === "30 mins") return `For ${trimmedGoal}, spend 15 minutes gathering resources, then 10 minutes doing one tiny action like reading one section.`;
    if (time === "1 hour") return `For ${trimmedGoal}, alternate 10 minutes of gentle progress with 5-minute rest breaks. Keep expectations low.`;
    if (time === "2 hours") return `For ${trimmedGoal}, focus on setup and clarity: organize notes, define what success looks like, complete one or two very small tasks.`;
  }

  return `For ${trimmedGoal}, pick one simple action you can finish in this time window and start it in the next 60 seconds.`;
}

function App() {
  const [goal, setGoal] = useState("");
  const [time, setTime] = useState("30 mins");
  const [energy, setEnergy] = useState("Medium");
  const [suggestion, setSuggestion] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    const next = generateSuggestion(goal, time, energy);
    setSuggestion(next);
    setHasSubmitted(true);
  };

  return (
    <div style={{
      minHeight: "100vh",
      backgroundColor: "#0f0f0f",
      color: "#f5f5f5",
      fontFamily: "'DM Sans', Helvetica, sans-serif",
      display: "flex",
      justifyContent: "center",
      paddingTop: "64px",
      paddingBottom: "64px",
      paddingLeft: "24px",
      paddingRight: "24px",
      boxSizing: "border-box",
    }}>
      <div style={{ width: "100%", maxWidth: "560px" }}>

        {/* Header */}
        <div style={{ marginBottom: "32px" }}>
          <h1 style={{ fontSize: "28px", fontWeight: "700", marginBottom: "4px" }}>What's Nxt</h1>
          <p style={{ fontSize: "13px", color: "#666" }}>stop overthinking, start doing</p>
        </div>

        {/* Input Card */}
        <div style={{
          backgroundColor: "#111",
          border: "1px solid #222",
          borderRadius: "20px",
          padding: "28px",
          marginBottom: "16px",
          boxSizing: "border-box",
          width: "100%",
        }}>
          <form onSubmit={handleGenerate}>

            {/* Goal input */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#666", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                What's your goal?
              </label>
              <input
                type="text"
                placeholder='e.g. "Learn React"'
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                style={{
                  width: "100%",
                  backgroundColor: "#1a1a1a",
                  border: "1px solid #2a2a2a",
                  borderRadius: "10px",
                  padding: "10px 14px",
                  fontSize: "14px",
                  color: "white",
                  outline: "none",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Time + Energy row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "20px" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#666", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Available time
                </label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  style={{
                    width: "100%",
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: "10px",
                    padding: "10px 14px",
                    fontSize: "14px",
                    color: "white",
                    outline: "none",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                    cursor: "pointer",
                  }}
                >
                  <option>15 mins</option>
                  <option>30 mins</option>
                  <option>1 hour</option>
                  <option>2 hours</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#666", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Current energy
                </label>
                <select
                  value={energy}
                  onChange={(e) => setEnergy(e.target.value)}
                  style={{
                    width: "100%",
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #2a2a2a",
                    borderRadius: "10px",
                    padding: "10px 14px",
                    fontSize: "14px",
                    color: "white",
                    outline: "none",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                    cursor: "pointer",
                  }}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
            </div>

            {/* Button */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                type="submit"
                style={{
                  backgroundColor: "white",
                  color: "black",
                  border: "none",
                  borderRadius: "999px",
                  padding: "10px 24px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontFamily: "inherit",
                }}
              >
                What should I do?
              </button>
            </div>

          </form>
        </div>

        {/* Result Card */}
        <AnimatePresence mode="wait">
          {hasSubmitted && (
            <motion.div
              key={suggestion}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              style={{
                backgroundColor: "#111",
                border: "1px solid #222",
                borderRadius: "20px",
                padding: "28px",
                boxSizing: "border-box",
                width: "100%",
              }}
            >
              <p style={{ fontSize: "11px", color: "#555", marginBottom: "10px", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Your next step
              </p>
              <p style={{ fontSize: "15px", lineHeight: "1.7", color: "#e8e8e8" }}>
                {suggestion}
              </p>
              <p style={{ fontSize: "11px", color: "#444", marginTop: "16px" }}>
                {time} · {energy} energy
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

export default App;