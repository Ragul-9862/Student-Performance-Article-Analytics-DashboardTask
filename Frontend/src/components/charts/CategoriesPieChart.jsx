// src/components/charts/CategoriesPieChart.jsx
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
        backgroundColor: ["#ff6384", "#36a2eb", "#ffce56"],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <h5 className="mb-3 font-semibold text-lg">Top 3 Categories</h5>
      <Pie data={chartData} />
    </div>
  );
};

export default CategoriesPieChart;
