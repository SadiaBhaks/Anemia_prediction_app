"use client";

import { useRouter } from "next/navigation";
import Lottie from "lottie-react";
import animationData from "../public/particle-animation.json"; // <-- add your Lottie JSON file here

export default function Home() {
  const router = useRouter();

  return (
    <div className="relative min-h-screen flex flex-col font-sans overflow-hidden">
      {/* ---------------- LOTTIE ANIMATION BACKGROUND ---------------- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Lottie
          animationData={animationData}
          loop
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* ---------------- NAVBAR ---------------- */}
      <nav
        style={{
          width: "100%",
          padding: "15px 40px",
          background: "rgba(255,255,255,0.8)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          position: "sticky",
          top: 0,
          zIndex: 30,
          backdropFilter: "saturate(180%) blur(6px)",
        }}
      >
        <h2
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: "#007bff",
            cursor: "pointer",
          }}
          onClick={() => router.push("/")}
        >
          🩺 Anemia Predictor
        </h2>

        <div>
          <button onClick={() => router.push("/auth/login")} style={navButton}>
            Login
          </button>
          <button
            onClick={() => router.push("/auth/signup")}
            style={{ ...navButton, marginLeft: 10, background: "#00b36b" }}
          >
            Signup
          </button>
        </div>
      </nav>

      {/* ---------------- HERO SECTION ---------------- */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 40,
          textAlign: "center",
          zIndex: 10, // content above Lottie
        }}
      >
        <h1
          style={{
            fontSize: 40,
            fontWeight: 700,
            color: "#0b2546",
            marginBottom: 20,
            textShadow: "0 2px 12px rgba(11,37,70,0.06)",
          }}
        >
          Welcome to Anemia Prediction App 🩸
        </h1>

        <p
          style={{
            width: "65%",
            maxWidth: 900,
            fontSize: 18,
            lineHeight: 1.7,
            color: "#2b3a4a",
            marginBottom: 40,
            background: "rgba(255,255,255,0.85)",
            padding: 18,
            borderRadius: 12,
            boxShadow: "0 6px 30px rgba(11,37,70,0.06)",
          }}
        >
          This platform helps predict anemia using machine learning models based
          on Hemoglobin, RBC count, Hematocrit levels, and other key health
          indicators. Get accurate early detection and support medical
          decision-making quickly and reliably.
        </p>

        <div style={{ display: "flex", alignItems: "center" }}>
          <button
            onClick={() => router.push("/auth/login")}
            style={{
              padding: "12px 28px",
              fontSize: 18,
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              marginRight: 10,
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            Login
          </button>

          <button
            onClick={() => router.push("/auth/signup")}
            style={{
              padding: "12px 28px",
              fontSize: 18,
              backgroundColor: "#00b36b",
              color: "#fff",
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              cursor: "pointer",
              transition: "0.2s",
            }}
          >
            Signup
          </button>

          <div
            style={{
              marginLeft: 15,
              fontSize: 30,
              color: "#007bff",
              animation: "arrowMove 0.9s infinite alternate ease-in-out",
            }}
          >
            ➤
          </div>
        </div>
      </main>

      {/* ---------------- FOOTER ---------------- */}
      <footer
        style={{
          width: "100%",
          background: "rgba(255,255,255,0.9)",
          padding: 15,
          textAlign: "center",
          fontSize: 14,
          color: "#333",
          zIndex: 20,
        }}
      >
        © {new Date().getFullYear()} Anemia Prediction System — All Rights Reserved.
      </footer>

      <style>{`
        @keyframes arrowMove {
          from { transform: translateX(0px); opacity: 0.9; }
          to { transform: translateX(8px); opacity: 1; }
        }

        button:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 8px 22px rgba(11,37,70,0.12);
        }
      `}</style>
    </div>
  );
}

const navButton: React.CSSProperties = {
  padding: "8px 18px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  fontSize: 15,
  cursor: "pointer",
  fontWeight: 700,
  transition: "0.2s",
};
