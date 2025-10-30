import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const StudentProgressChart = ({ data }) => {
  if (!data || data.length === 0)
    return <p className="text-gray-500 text-center">No student progress data available.</p>;

  const chartData = {
    labels: data.map((s) => s.studentName || s.name || 'Unknown'),
    datasets: [
      {
        label: 'Average Progress (%)',
        data: data.map((s) => Number(s.avgProgress || 0).toFixed(1)),
        borderColor: '#6366F1',
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'top' },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: { display: true, text: 'Progress (%)' },
      },
      x: {
        title: { display: true, text: 'Students' },
      },
    },
  };

  return <Line data={chartData} options={options} />;
};

export default StudentProgressChart;
