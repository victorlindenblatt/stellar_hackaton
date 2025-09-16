import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  BarChart,
  Bar,
} from "recharts";

const kpis = [
  { title: "Energia Consumida", value: "12.450 kWh", color: "text-green-600" },
  { title: "Clientes Ativos", value: "320", color: "text-blue-600" },
  { title: "CO₂ Evitado", value: "18 Ton", color: "text-emerald-600" },
];

const energyMix = [
  { name: "Solar", value: 45 },
  { name: "Eólica", value: 30 },
  { name: "Hidrelétrica", value: 20 },
  { name: "Biomassa", value: 5 },
];
const COLORS = ["#34d399", "#60a5fa", "#facc15", "#a78bfa"];

const monthlyData = [
  { month: "Jan", consumo: 2400 },
  { month: "Fev", consumo: 1398 },
  { month: "Mar", consumo: 2800 },
  { month: "Abr", consumo: 3908 },
  { month: "Mai", consumo: 4800 },
  { month: "Jun", consumo: 3800 },
];

const clientVsEnergy = [
  { name: "Cliente A", energia: 400, clientes: 24 },
  { name: "Cliente B", energia: 300, clientes: 13 },
  { name: "Cliente C", energia: 200, clientes: 10 },
  { name: "Cliente D", energia: 278, clientes: 8 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpis.map((kpi, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md text-center"
          >
            <h2 className="text-gray-500 text-sm">{kpi.title}</h2>
            <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pizza */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center">
          <h2 className="text-gray-700 font-semibold mb-4">Matriz Energética</h2>
          <PieChart width={300} height={300}>
            <Pie
              data={energyMix}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >
              {energyMix.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        {/* Linha */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-gray-700 font-semibold mb-4">Consumo Mensal</h2>
          <LineChart width={300} height={250} data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="consumo" stroke="#34d399" />
          </LineChart>
        </div>

        {/* Barras */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-gray-700 font-semibold mb-4">Clientes vs Energia</h2>
          <BarChart width={300} height={250} data={clientVsEnergy}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="energia" fill="#60a5fa" />
            <Bar dataKey="clientes" fill="#facc15" />
          </BarChart>
        </div>
      </div>
    </div>
  );
}
  