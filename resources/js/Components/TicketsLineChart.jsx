import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function TicketsLineChart({ chartData }) {

  const data = {
    labels: chartData.labels,
    datasets: [
      {
        label: "Tickets Created",
        data: chartData.data,
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow mt-6">
      <h2 className="text-lg font-semibold mb-4">Tickets Last 7 Days</h2>
      <Line data={data} />
    </div>
  );
}