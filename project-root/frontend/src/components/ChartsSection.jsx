import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ChartsSection({ history }) {
  // Sort history chronologically
  const sortedHistory = [...history].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  
  // Last 20 predictions
  const recentHistory = sortedHistory.slice(-20);

  const data = {
    labels: recentHistory.map((_, i) => `T-${recentHistory.length - i}`),
    datasets: [
      {
        label: 'Model Confidence',
        data: recentHistory.map(h => h.confidence * 100),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => `Confidence: ${context.parsed.y.toFixed(1)}%`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      }
    }
  };

  return (
    <div className="glass-card">
      <h2 className="text-xl font-bold mb-4 text-slate-800">Confidence Trends</h2>
      <div className="h-[250px] w-full">
        {history.length > 0 ? (
          <Line data={data} options={options} />
        ) : (
          <div className="h-full flex items-center justify-center text-slate-400">
            Insufficient data for chart
          </div>
        )}
      </div>
    </div>
  );
}
