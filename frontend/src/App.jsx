import React, { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";

const examplePrompts = [
  "Create a HTML page with a blue background",
  "Add a button to the top right corner",
  "Make a contact form with email and message fields",
  "Build a responsive landing page with a navbar",
  "Insert a footer with social media icons",
"Add a login button in the right corner",
"Add a container that has 'email''password' and that popup in the middle on clicking 'login' button"

];

function App() {
  const [input, setInput] = useState("// Describe what you want...");
  const [currentCode, setCurrentCode] = useState("");
  const [viewMode, setViewMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    const newWindow = window.open("", "_blank");
    if (!newWindow) return alert("Popup blocked!");

    newWindow.document.write("Generating...");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8000/generate", {
        prompt: input
      });
      const updatedCode = res.data.code;
      setCurrentCode(updatedCode);
      newWindow.document.open();
      newWindow.document.write(updatedCode);
      newWindow.document.close();
    } catch (err) {
      newWindow.document.write("<h1>Error</h1>");
      alert("Error: " + err.message);
    }

    setLoading(false);
  };

  const handleReset = async () => {
    await axios.post("http://localhost:8000/reset");
    setCurrentCode("");
    alert("Memory reset.");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    alert("Code copied!");
  };

  return (
    <div style={{ display: "flex", height: "100vh", backgroundColor: "#1e1e1e", color: "#fff" }}>
      <div style={{ flex: 2, padding: "1rem" }}>
        <h1>🧠 AI Code Generator</h1>
        <Editor
          height="50vh"
          defaultLanguage="markdown"
          value={input}
          onChange={(value) => setInput(value || "")}
          theme="vs-dark"
        />
        <div style={{ marginTop: "1rem", display: "flex", gap: "1rem" }}>
          <button onClick={handleRun} disabled={loading}>▶ Run</button>
          <button onClick={handleReset}>🔄 Reset</button>
          <button onClick={() => setViewMode(!viewMode)}>👁 View Code</button>
        </div>
        {viewMode && (
          <div style={{ marginTop: "1rem", backgroundColor: "#333", padding: "1rem", borderRadius: "8px" }}>
            <h3>Generated Code:</h3>
            <textarea
              style={{ width: "100%", height: "200px", backgroundColor: "#222", color: "#0f0", padding: "1rem" }}
              value={currentCode}
              onChange={(e) => setCurrentCode(e.target.value)}
            />
            <button onClick={handleCopy} style={{ marginTop: "0.5rem" }}>📋 Copy</button>
          </div>
        )}
      </div>

      <div style={{ flex: 1, padding: "1rem", backgroundColor: "#2a2a2a", overflowY: "auto" }}>
        <h2>💡 Prompts</h2>
        {examplePrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => setInput(prompt)}
            style={{
              width: "100%", margin: "0.5rem 0", padding: "0.5rem",
              backgroundColor: "#444", color: "#fff", border: "none", borderRadius: "5px"
            }}
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
