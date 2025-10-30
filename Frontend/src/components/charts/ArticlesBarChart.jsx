// src/components/charts/ArticlesBarChart.jsx
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ArticlesBarChart = ({ data }) => {
  const chartData = {
    labels: data.map((a) => a.title),
    datasets: [
      {
        label: 'Views',
        data: data.map((a) => a.views),
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderRadius: 8
      }
    ]
  };

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h5 className="mb-3 font-semibold text-lg">Articles vs Views</h5>
      <Bar data={chartData} />
    </div>
  );
};

export default ArticlesBarChart;
