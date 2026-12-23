import { useEffect, useState } from "react";

function App() {
  const [status, setStatus] = useState("checking backend...");

  useEffect(() => {
    fetch("http://localhost:4000/api/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.message))
      .catch(() =>
        setStatus("could not reach backend — is the server running?"),
      );
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-8">
      <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">NeedLink</h1>
        <p className="text-gray-600">
          Backend status:{" "}
          <span className="font-medium text-gray-900">{status}</span>
        </p>
      </div>
    </div>
  );
}

export default App;
