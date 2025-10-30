// src/components/charts/ArticlesApexBarChart.jsx
import React from 'react';
import Chart from 'react-apexcharts';

const ArticlesApexBarChart = ({ data = [] }) => {
  const options = {
    chart: {
      type: 'bar',
      toolbar: { show: false }
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        horizontal: false,
        columnWidth: '55%'
      }
    },
    dataLabels: { enabled: false },
    xaxis: {
      categories: data.map((item) => item.title),
      labels: {
        rotate: -45,
        style: {
          fontSize: '12px',
          colors: '#6B7280'
        }
      }
    },
    yaxis: {
      title: { text: 'Views' },
      labels: {
        style: { colors: '#6B7280' }
      }
    },
    colors: ['#36A2EB'],
    grid: {
      borderColor: '#E5E7EB',
      strokeDashArray: 3
    },
    tooltip: {
      y: {
        formatter: (val) => `${val} views`
      }
    }
  };

  const series = [
    {
      name: 'Views',
      data: data.map((item) => item.views)
    }
  ];

  return (
    <div>
      <div className="bg-white p-2 rounded-2xl shadow-sm">
        <Chart options={options} series={series} type="bar" height={320} />
      </div>
    </div>
  );
};

export default ArticlesApexBarChart;
