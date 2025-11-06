
import React, { useEffect, useRef } from 'react';
import { Chart, DoughnutController, ArcElement, Legend, Title, Tooltip } from 'chart.js';

Chart.register(DoughnutController, ArcElement, Legend, Title, Tooltip);

interface DoughnutChartProps {
  data: { [key: string]: number };
}

const DoughnutChart: React.FC<DoughnutChartProps> = ({ data }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      
      const ctx = chartRef.current.getContext('2d');
      if (ctx) {
        chartInstance.current = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: Object.keys(data),
            datasets: [{
              label: 'Files',
              data: Object.values(data),
              backgroundColor: ['#38bdf8', '#7dd3fc', '#bae6fd', '#e0f2fe', '#f0f9ff', '#e2e8f0'],
              borderColor: '#f8fafc',
              borderWidth: 4,
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  padding: 15,
                  boxWidth: 12,
                  font: { size: 12 }
                }
              },
              title: {
                display: true,
                text: 'Repository File Types',
                font: { size: 16, weight: 'bold' as const },
                padding: { top: 10, bottom: 20 }
              }
            },
            cutout: '60%'
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [data]);

  return (
    <div className="relative w-full max-w-[450px] mx-auto h-[450px] max-h-[80vh]">
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default DoughnutChart;
