import React, { useState } from "react";

function App() {
  const [dream, setDream] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateDream = async () => {
    if (!dream) return alert("Please enter a dream!");
    setLoading(true);
    setError("");
    setVideoUrl("");

    try {
      const response = await fetch("http://localhost:5000/generate-dream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dream }),
      });

      const data = await response.json();
      if (data.videoUrl) {
        setVideoUrl(data.videoUrl);
      } else if (data.error) {
        setError(data.error);
      }
    } catch (err) {
      setError("Failed to fetch from backend. Make sure it is running.");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>AI Dream Visualizer</h1>
      <textarea
        rows={4}
        cols={50}
        placeholder="Describe your dream..."
        value={dream}
        onChange={(e) => setDream(e.target.value)}
      />
      <br />
      <button onClick={generateDream} style={{ marginTop: "1rem" }}>
        {loading ? "Generating..." : "Generate Dream Video"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {videoUrl && (
        <div style={{ marginTop: "2rem" }}>
          <h2>Your Dream Video:</h2>
          <video
            src={videoUrl}
            controls
            autoPlay
            style={{ width: "720px", height: "auto" }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
