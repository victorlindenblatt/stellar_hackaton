import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Invoice from "./components/Invoice.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [view, setView] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header />
      <nav className="bg-white shadow px-6 py-3 flex gap-4">
        <button
          onClick={() => setView("dashboard")}
          className={`px-4 py-2 rounded-lg ${
            view === "dashboard"
              ? "bg-green-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setView("invoice")}
          className={`px-4 py-2 rounded-lg ${
            view === "invoice"
              ? "bg-green-600 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          Fatura
        </button>
      </nav>
      <main className="flex-1 p-6">
        {view === "dashboard" ? <Dashboard /> : <Invoice />}
      </main>
      <Footer />
    </div>
  );
}
