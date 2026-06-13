import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, ArcElement,
  LineElement, PointElement, Tooltip, Legend,
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, ArcElement,
  LineElement, PointElement, Tooltip, Legend
);

const COLORS = [
  "#7c5cfc","#22c55e","#f59e0b","#ef4444","#06b6d4",
  "#ec4899","#84cc16","#f97316","#8b5cf6","#14b8a6",
];

export default function ResultChart({ columns, rows, chartType = "bar" }) {
  if (!columns || !rows || rows.length === 0) return null;

  const labels = rows.map((r) => String(r[0]));
  const values = rows.map((r) => Number(r[1]));

  const commonOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#e8eaf0", font: { family: "Inter" } } },
      tooltip: {
        backgroundColor: "#1e2330",
        titleColor: "#e8eaf0",
        bodyColor: "#7a8299",
        borderColor: "#2a3047",
        borderWidth: 1,
      },
    },
  };

  const dataset = {
    label: columns[1] || "Value",
    data: values,
    backgroundColor: chartType === "pie" ? COLORS : COLORS[0],
    borderColor: chartType === "pie" ? COLORS : COLORS[0],
    borderWidth: chartType === "line" ? 2 : 1,
    borderRadius: chartType === "bar" ? 6 : 0,
    tension: 0.4,
    fill: false,
    pointBackgroundColor: COLORS[0],
  };

  const data = { labels, datasets: [dataset] };

  const barOpts = {
    ...commonOptions,
    scales: {
      x: { ticks: { color: "#7a8299" }, grid: { color: "#2a3047" } },
      y: { ticks: { color: "#7a8299" }, grid: { color: "#2a3047" } },
    },
  };

  return (
    <div style={{ marginTop: 12, maxWidth: 560 }}>
      {chartType === "bar" && <Bar data={data} options={barOpts} />}
      {chartType === "pie" && <Pie data={data} options={commonOptions} />}
      {chartType === "line" && <Line data={data} options={barOpts} />}
    </div>
  );
}
