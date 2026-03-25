import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function StatusChart({ stats }) {

  const data = {
    labels: ["Pending", "In Progress", "Completed", "On Hold"],
    datasets: [
      {
        label: "Tickets",
        data: [
          stats.pending,
          stats.inprogress,
          stats.completed,
          stats.onhold
        ],
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow mt-6">
      <h2 className="text-lg font-semibold mb-4">Tickets by Status</h2>
      <Bar data={data} />
    </div>
  );
}