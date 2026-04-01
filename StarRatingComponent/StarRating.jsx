import React, { useState } from "react";

export default function StarRating({ maxStars = 5, onChange, rating }) {
const [hoveredIndex, setHoveredIndex] = useState(-1);

  const activeIndex = hoveredIndex >= 0 ? hoveredIndex : rating - 1;

  return (
    <div>
      <div
        style={{ display: "flex", gap: "4px", cursor: "pointer" }}
        onMouseLeave={() => setHoveredIndex(-1)}
      >
        {Array.from({ length: maxStars }, (_, i) => (
          <span
            key={i}
            onClick={() => onChange(i + 1)}
            onMouseEnter={() => setHoveredIndex(i)}
            style={{
              fontSize: "2rem",
              color: i <= activeIndex ? "#f59e0b" : "#d1d5db",
            }}
          >
            {i <= activeIndex ? "★" : "☆"}
          </span>
        ))}
      </div>
      <p>Rating: {rating} / {maxStars}</p>
    </div>
  );
}


// ─── TEST HARNESS (leave this as-is to verify your solution) ────

export function App() {
  const [rating, setRating] = useState(0);

  return (
    <div style={{ padding: "2rem", fontFamily: "system-ui, sans-serif", height: '100vh',
      width: '100vw'
     }}>
      <h2 style={{ marginBottom: "1rem" }}>Star Rating Demo</h2>

      <StarRating maxStars={5} onChange={(r) => setRating(r)} rating={rating} />

      <p style={{ marginTop: "1.5rem", color: "#6b7280" }}>
        Callback received: <strong>{rating}</strong>
      </p>

      <h3 style={{ marginTop: "2rem", marginBottom: "0.5rem" }}>
        10-star variant
      </h3>
      <StarRating maxStars={10} onChange={(r) => console.log("10-star:", r)} />
    </div>
  );
}
