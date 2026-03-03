import { useState } from "react";

function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const chr = str.charCodeAt(i);
    hash = (hash << 5) - hash + chr;
    hash |= 0;
  }
  return (hash >>> 0).toString(16);
}

function App() {
  const [blocks, setBlocks] = useState([]);

  const handleAddBlock = () => {
    const data = window.prompt("Enter data for the new block:");
    if (data === null) return;

    const previousHash = blocks.length === 0 ? "0" : blocks[blocks.length - 1].hash;
    const index = blocks.length + 1;
    const inputForHash = `${index}|${previousHash}|${data}`;
    const hash = simpleHash(inputForHash);

    const newBlock = { index, data, previousHash, hash };
    setBlocks([...blocks, newBlock]);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        margin: 0,
        padding: "32px 16px",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        background: "#0f172a",
        color: "#e5e7eb",
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 800,
          background: "#020617",
          borderRadius: 12,
          border: "1px solid #1f2937",
          padding: "20px 18px",
          boxShadow: "0 18px 40px rgba(15, 23, 42, 0.85)",
        }}
      >
        <h1
          style={{
            margin: "0 0 16px",
            textAlign: "center",
            fontSize: "1.6rem",
            letterSpacing: "0.04em",
          }}
        >
          Blockchain Simulator
        </h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 18,
          }}
        >
          <button
            onClick={handleAddBlock}
            style={{
              border: "none",
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: "0.95rem",
              fontWeight: 500,
              cursor: "pointer",
              background: "linear-gradient(to right, #2563eb, #22c55e)",
              color: "#f9fafb",
              boxShadow: "0 10px 22px rgba(37, 99, 235, 0.5)",
            }}
          >
            Add Block
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {blocks.map((block) => (
            <div
              key={block.index}
              style={{
                borderRadius: 10,
                padding: "10px 12px",
                border: "1px solid #1f2937",
                background: "#020617",
              }}
            >
              <h3 style={{ margin: "0 0 8px", fontSize: "1rem" }}>
                Block #{block.index}
              </h3>

              <p style={{ fontSize: "0.9rem", margin: "3px 0" }}>
                <span style={{ fontWeight: 500, color: "#9ca3af" }}>Data: </span>
                <span
                  style={{
                    fontFamily:
                      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                    wordBreak: "break-all",
                  }}
                >
                  {block.data}
                </span>
              </p>

              <p style={{ fontSize: "0.9rem", margin: "3px 0" }}>
                <span style={{ fontWeight: 500, color: "#9ca3af" }}>
                  Previous Hash:{" "}
                </span>
                <span
                  style={{
                    fontFamily:
                      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                    wordBreak: "break-all",
                  }}
                >
                  {block.previousHash}
                </span>
              </p>

              <p style={{ fontSize: "0.9rem", margin: "3px 0" }}>
                <span style={{ fontWeight: 500, color: "#9ca3af" }}>Hash: </span>
                <span
                  style={{
                    fontFamily:
                      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                    wordBreak: "break-all",
                  }}
                >
                  {block.hash}
                </span>
              </p>

              <hr
                style={{
                  border: "none",
                  borderTop: "1px solid #111827",
                  margin: "8px 0 0",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;