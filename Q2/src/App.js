import "./App.css";
import { useMemo, useState } from "react";

// Kiểm tra dữ liệu đầu vào
function isValidPoint(point) {
  if (typeof point !== "object" || point === null) return false;
  const hasX = Object.prototype.hasOwnProperty.call(point, "x");
  const hasY = Object.prototype.hasOwnProperty.call(point, "y");
  if (!hasX || !hasY) return false;
  return Number.isFinite(point.x) && Number.isFinite(point.y);
}

// Tính độ dài các cạnh của Polygon
function computeEdgeLengths(points) {
  if (!Array.isArray(points) || points.length < 3) return [];

  const lengths = [];
  for (let i = 0; i < points.length; i += 1) {
    const current = points[i];
    const next = points[(i + 1) % points.length];
    const dx = next.x - current.x;
    const dy = next.y - current.y;
    lengths.push(Math.hypot(dx, dy));
  }
  return lengths;
}

// Định dạng, làm tròn số
function formatNumber(value) {
  const rounded = Math.round((value + Number.EPSILON) * 10000) / 10000;
  if (Number.isInteger(rounded)) return String(rounded);
  // Show up to 4 decimals, trim trailing zeros and trailing dot
  return rounded.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
}

// Chuẩn hóa chuỗi về định dạng JSON
function normalizeToJsonLike(text) {
  let normalized = text.trim();
  if (!normalized) return normalized;
  // Replace single quotes with double quotes
  normalized = normalized.replace(/'/g, '"');
  // Quote unquoted object keys: { x: 1, y: 2 } -> { "x": 1, "y": 2 }
  normalized = normalized.replace(
    /([\{,]\s*)([A-Za-z_][A-Za-z0-9_]*)\s*:/g,
    '$1"$2":'
  );
  // Remove trailing commas before closing } or ]
  normalized = normalized.replace(/,(\s*[}\]])/g, "$1");
  return normalized;
}

// Phân tích mảng đầu vào để lấy ra các điểm
function parsePointsInput(inputText) {
  const result = { points: [], error: "" };
  const trimmed = inputText.trim();
  if (!trimmed) {
    result.error = "Hãy nhập mảng điểm hợp lệ.";
    return result;
  }
  try {
    const parsed = JSON.parse(trimmed);
    result.points = parsed;
    return result;
  } catch (_) {
    try {
      const normalized = normalizeToJsonLike(trimmed);
      const parsed = JSON.parse(normalized);
      result.points = parsed;
      return result;
    } catch (e2) {
      result.error = "Dữ liệu không hợp lệ. Hãy nhập lại";
      return result;
    }
  }
}

const SAMPLE = `[
  { x: 0, y: 0 },
  { x: 3, y: 0 },
  { x: 3, y: 4 }
]`;

function App() {
  const [input, setInput] = useState(SAMPLE);

  const { points, error } = useMemo(() => {
    const parsedResult = parsePointsInput(input);
    if (parsedResult.error) return parsedResult;
    if (!Array.isArray(parsedResult.points)) {
      return { points: [], error: "Dữ liệu phải là một mảng các điểm." };
    }
    const clean = parsedResult.points.map((p) => ({
      x: Number(p.x),
      y: Number(p.y),
    }));
    if (!clean.every(isValidPoint)) {
      return { points: [], error: "Mỗi điểm cần có thuộc tính số: x và y." };
    }
    if (clean.length < 3) {
      return { points: [], error: "Cần ít nhất 3 điểm để tạo Polygon." };
    }
    return { points: clean, error: "" };
  }, [input]);

  const lengths = useMemo(() => computeEdgeLengths(points), [points]);

  return (
    <div
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: 16,
        fontFamily: "sans-serif",
      }}
    >
      <h1 style={{ fontSize: 20, marginBottom: 12 }}>
        Tính độ dài các cạnh của Polygon
      </h1>

      <label
        htmlFor="points-input"
        style={{ display: "block", fontWeight: 600, marginBottom: 8 }}
      >
        Nhập mảng điểm
      </label>
      <textarea
        id="points-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={10}
        style={{
          width: "100%",
          fontFamily: "monospace",
          fontSize: 14,
          padding: 8,
        }}
        placeholder="Ví dụ: [ { x: 0, y: 0 }, { x: 3, y: 0 }, { x: 3, y: 4 } ]"
      />

      {error ? (
        <p style={{ color: "crimson", marginTop: 8 }}>{error}</p>
      ) : (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Kết quả:</div>
          <ul>
            {lengths.map((len, idx) => (
              <li key={idx}>
                Cạnh {idx + 1}: {formatNumber(len)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
