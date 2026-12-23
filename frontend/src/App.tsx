import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [status, setStatus] = useState("checking backend...");

  useEffect(() => {
    fetch("http://localhost:4000/api/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.message))
      .catch(() => setStatus("could not reach backend — is the server running?"));
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>NeedLink</h1>
      <p>Backend status: {status}</p>
    </div>
  );
}

export default App;
