import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

const CategoriesPieChart = ({ data }) => {
  const chartData = {
    labels: data.map((c) => c.category),
    datasets: [
      {
        label: "Views",
        data: data.map((c) => c.views),
        backgroundColor: ["#6366F1", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { position: "bottom" },
    },
    maintainAspectRatio: false,
  };

  return (
    <div style={{ height: "300px" }}>
      <Pie data={chartData} options={options} />
    </div>
  );
};

export default CategoriesPieChart;
