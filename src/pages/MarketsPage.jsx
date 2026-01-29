import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, Title, Tooltip, Legend, LineElement, PointElement } from 'chart.js';

// Register the necessary chart components (including PointElement for the data points)
ChartJS.register(
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement // Register the "point" element for data points
);

const MarketsPage = () => {
  // Sample chart data
  const data = {
    labels: ['2026-01-01', '2026-01-02', '2026-01-03', '2026-01-04', '2026-01-05'], // X-axis labels
    datasets: [
      {
        label: 'BTC/USDT',
        data: [40000, 42000, 41500, 43000, 44000], // Y-axis data (price values)
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.4,
        pointRadius: 5, // Specify point size for better visibility
      },
    ],
  };

  // Options for the chart
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            return `Price: $${tooltipItem.raw}`;
          },
        },
      },
    },
  };

  return (
    <div className="market-page">
      <h2 className="mb-4 font-semibold text-5xl">Markets Overview</h2>
      <div className="chart-container" style={{ width: '100%', height: '400px' }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}

export default MarketsPage;
