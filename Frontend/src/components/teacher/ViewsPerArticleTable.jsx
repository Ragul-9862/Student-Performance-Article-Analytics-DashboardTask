import { useState } from 'react';
import { Bar, Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  ArcElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { ButtonGroup, Button } from 'react-bootstrap';

// ✅ Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, ArcElement, PointElement, Title, Tooltip, Legend);

const ViewsPerArticleChart = ({ data = [] }) => {


  if (!data.length) return <p className="text-muted">No view data available.</p>;

  // ✅ Prepare chart data
  const chartData = {
    labels: data.map((item) => item.title),
    datasets: [
      {
        label: 'Views per Article',
        data: data.map((item) => item.views),
        backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'],
        borderColor: '#fff',
        borderWidth: 1
      }
    ]
  };



  return (
    <div className="text-center">
      {/* Chart Type Switcher */}
      <ButtonGroup className="mb-3"></ButtonGroup>

      <div style={{  margin: '0 auto' }}>
        <Pie data={chartData} />
      </div>
    </div>
  );
};

export default ViewsPerArticleChart;
