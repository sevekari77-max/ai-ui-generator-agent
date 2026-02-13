"use client";

import { useState } from "react";
import { PlanRenderer } from "@/components/PlanRenderer";
import { validatePlan } from "@/lib/validatePlan";

export default function Home() {
  const [message, setMessage] = useState("");
  const [plan, setPlan] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [lastDiff, setLastDiff] = useState("");
  const [addedTypes, setAddedTypes] = useState<string[]>([]);
  const [explanation, setExplanation] = useState("");
  const [code, setCode] = useState("");

  async function handleGenerate() {
    if (!message) return;

    setLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          existingPlan: plan,
        }),
      });

      const data = await res.json();

      if (data.plan) {
        const validated = validatePlan(data.plan);
        if (!validated) return;

        if (plan) {
          const result = diffPlans(plan, validated);
          setLastDiff(result.text);
          setAddedTypes(result.added);
        } else {
          setLastDiff("");
          setAddedTypes([]);
        }

        setExplanation(data.explanation || "");
        setCode(data.code || "");

        setPlan(validated);
        setHistory((prev) => [...prev, validated]);
      }
    } catch {
      alert("Request failed");
    }

    setLoading(false);
  }

  function restoreVersion(index: number) {
    setPlan(history[index]);
    setLastDiff("");
    setAddedTypes([]);
    setExplanation("");
    setCode("");
  }

  function countElements(layout: any[], map: Record<string, number>) {
    layout.forEach((item) => {
      map[item.component] = (map[item.component] || 0) + 1;
      if (item.children) countElements(item.children, map);
    });
  }

  function summarizePlan(plan: any) {
    if (!plan || !plan.layout) return "";

    const counts: Record<string, number> = {};
    countElements(plan.layout, counts);

    return Object.entries(counts)
      .map(([component, count]) => `${count} ${component}`)
      .join(", ");
  }

  function diffPlans(oldPlan: any, newPlan: any) {
    const oldCounts: Record<string, number> = {};
    const newCounts: Record<string, number> = {};

    countElements(oldPlan.layout, oldCounts);
    countElements(newPlan.layout, newCounts);

    const allKeys = new Set([
      ...Object.keys(oldCounts),
      ...Object.keys(newCounts),
    ]);

    const changes: string[] = [];
    const added: string[] = [];

    allKeys.forEach((key) => {
      const diff = (newCounts[key] || 0) - (oldCounts[key] || 0);

      if (diff > 0) {
        changes.push(`+${diff} ${key}`);
        added.push(key);
      }

      if (diff < 0) changes.push(`${diff} ${key}`);
    });

    return {
      text: changes.length ? changes.join(", ") : "No structural changes",
      added,
    };
  }

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "sans-serif" }}>

      {/* LEFT PANEL */}
      <div style={{ flex: 1, padding: 32, overflowY: "auto", background: "#f9fafb" }}>

        <h1>AI UI Generator</h1>

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your UI..."
          style={{ width: 300, marginRight: 10 }}
        />

        <button onClick={handleGenerate} disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>

        <div style={{ marginTop: 40 }}>
          <h2>Live Preview</h2>

          {plan && (
            <>
              <p>Layout contains: {summarizePlan(plan)}</p>
              <p style={{ color: "blue" }}>{lastDiff}</p>
              <p style={{ color: "green" }}>{explanation}</p>
            </>
          )}

          {plan ? (
            <PlanRenderer
              layout={plan.layout}
              highlightTypes={addedTypes}
            />
          ) : (
            <p>No plan yet</p>
          )}
        </div>

        <div style={{ marginTop: 40 }}>
          <h2>Version History</h2>
          {history.map((_, index) => (
            <button key={index} onClick={() => restoreVersion(index)}>
              Version {index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div
        style={{
          width: "50%",
          borderLeft: "1px solid #ccc",
          padding: 24,
          backgroundColor: "#0d1117",
          color: "#e6edf3",
          fontSize: "14px",
          lineHeight: "1.5",
          fontFamily: "monospace",
          whiteSpace: "pre",
          overflowY: "auto",
        }}
      >
        <h2>Generated Code</h2>
        {code || "// No code yet"}
      </div>
    </div>
  );
}
