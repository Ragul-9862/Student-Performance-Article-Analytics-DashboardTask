import ReactApexChart from 'react-apexcharts';

const ArticlesBarChart = ({ data }) => {
  const chartData = {
    series: [{ name: 'Views', data: data.map((a) => a.views) }],
    options: {
      chart: { type: 'bar', height: 300 },
      xaxis: { categories: data.map((a) => a.title), title: { text: 'Articles' } },
      yaxis: { title: { text: 'Views' } },
      colors: ['#3B82F6'],
    },
  };

  return <ReactApexChart options={chartData.options} series={chartData.series} type="bar" height={300} />;
};

export default ArticlesBarChart;
