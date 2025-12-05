"use client";
import { useState } from "react";

interface PredictionResponse {
  prediction: number;
  probability: number[];
}

export default function Home() {
  const [age, setAge] = useState<number>(25);
  const [gender, setGender] = useState<string>("Female");
  const [hemoglobin, setHemoglobin] = useState<number>(13.0);
  const [rbc, setRBC] = useState<number>(4.5);
  const [hct, setHCT] = useState<number>(40.0);

  const [prediction, setPrediction] = useState<number | null>(null);
  const [probability, setProbability] = useState<number[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          Age: age,
          Gender: gender === "Male" ? 1 : 0,
          Hemoglobin: hemoglobin,
          RBC: rbc,
          HCT: hct,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Backend API failed");
      }

      const data: PredictionResponse = await response.json();
      setPrediction(data.prediction);
      setProbability(data.probability);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Unknown error occurred");
      setPrediction(null);
      setProbability(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "start",
        paddingTop: "40px",
        fontFamily: "Segoe UI, sans-serif",
        backgroundImage: "url('/background.jpg')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        style={{
          maxWidth: "550px",
          width: "100%",
          padding: "25px",
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.85)",
          borderRadius: "12px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.15)",
        }}
      >
        <h1 style={{ textAlign: "center", fontSize: "28px", marginBottom: "20px" }}>
          🩺 Anemia Prediction System
        </h1>

        <form style={{ display: "flex", flexDirection: "column", gap: "12px" }} onSubmit={handleSubmit}>
          <label>Age</label>
          <input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} style={inputStyle} />

          <label>Gender</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)} style={inputStyle}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <label>Hemoglobin (g/dL)</label>
          <input type="number" step="0.1" value={hemoglobin} onChange={(e) => setHemoglobin(Number(e.target.value))} style={inputStyle} />

          <label>RBC (million/μL)</label>
          <input type="number" step="0.1" value={rbc} onChange={(e) => setRBC(Number(e.target.value))} style={inputStyle} />

          <label>HCT (%)</label>
          <input type="number" step="0.1" value={hct} onChange={(e) => setHCT(Number(e.target.value))} style={inputStyle} />

          <button
            type="submit"
            style={{
              padding: "12px",
              fontSize: "18px",
              backgroundColor: "#007bff",
              borderRadius: "8px",
              border: "none",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "0.3s",
            }}
          >
            {loading ? "Predicting..." : "Predict"}
          </button>
        </form>

        {error && <p style={{ color: "red", marginTop: "20px", textAlign: "center" }}>⚠ {error}</p>}

        {prediction !== null && probability !== null && (
          <div style={{ marginTop: "25px", padding: "20px", background: "#f2faff", borderLeft: "6px solid #007bff", borderRadius: "10px", boxShadow: "0 3px 10px rgba(0,0,0,0.1)" }}>
            <h2 style={{ fontSize: "22px", marginBottom: "10px" }}>🧾 Medical Report Summary</h2>
            <p style={{ fontSize: "20px", fontWeight: "bold" }}>
              Result: {prediction === 1 ? <span style={{ color: "red" }}>🛑 Anemic</span> : <span style={{ color: "green" }}>🟢 Normal</span>}
            </p>
            <h3 style={{ marginTop: "15px" }}>Probability Breakdown</h3>
            <p>Normal: {(probability[0] * 100).toFixed(2)}%</p>
            <p>Anemic: {(probability[1] * 100).toFixed(2)}%</p>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "16px",
} as React.CSSProperties;
