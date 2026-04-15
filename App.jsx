import { useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [number, setNumber] = useState("");

  const handleCall = async () => {
    await axios.post(`${API}/api/calls/start`, { number });
    alert("Call Started");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>AutoDialer Dashboard</h1>

      <input
        value={number}
        onChange={(e) => setNumber(e.target.value)}
        placeholder="Enter phone number"
      />

      <button onClick={handleCall}>Call</button>
    </div>
  );
}
