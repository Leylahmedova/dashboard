import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { useMemo } from "react";
import * as React from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface DailyRevenueChartProps {
  chartData: { labels: string[]; data: number[] };
  selectedDays: 7 | 30;
  onDaysChange: (days: 7 | 30) => void;
}

const DailyRevenueChart: React.FC<DailyRevenueChartProps> = ({
  chartData,
  selectedDays,
  onDaysChange,
}) => {
  const memoizedChartData = useMemo(
    () => ({
      labels: chartData.labels,
      datasets: [
        {
          label: "Daily total revenue",
          data: chartData.data,
          borderColor: "rgb(75, 192, 192)",
          backgroundColor: "rgba(75, 192, 192, 0.5)",
          tension: 0.2,
          pointRadius: 3,
        },
      ],
    }),
    [chartData]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      plugins: {
        legend: { position: "top" as const },
        title: { display: true, text: `Last ${selectedDays} Days Revenue` },
        tooltip: {
          callbacks: {
            label: function (context: any) {
              let label = context.dataset.label || "";
              if (label) label += ": ";
              if (context.parsed.y !== null) {
                label += new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: "USD",
                }).format(context.parsed.y);
              }
              return label;
            },
          },
        },
      },
      scales: {
        y: {
          title: { display: true, text: "Revenue ($)" },
          ticks: {
            callback: function (value: any) {
              return new Intl.NumberFormat("en-US", {
                notation: "compact",
                compactDisplay: "short",
              }).format(value);
            },
          },
        },
      },
    }),
    [selectedDays]
  );

  return (
    <div>
      <div className="change-btns" style={{ marginBottom: "10px" }}>
        <button
          onClick={() => onDaysChange(7)}
          style={{
           
            padding: "5px 10px",
            border: selectedDays === 7 ? "1px solid #80ad82ff" : "1px solid #ccc",
            backgroundColor: selectedDays === 7 ? "#e8f5e9" : "white",
            cursor: "pointer",
          }}
        >
          Last 7 days
        </button>
        <button
          onClick={() => onDaysChange(30)}
          style={{
            padding: "5px 10px",
            border:
              selectedDays === 30 ? "1px solid #80ad82ff" : "1px solid #ccc",
            backgroundColor: selectedDays === 30 ? "#e8f5e9" : "white",
            cursor: "pointer",
          }}
        >
          Last 30 days
        </button>
      </div>
      <div
        className="chart-container"
        style={{ width: "500px", height: "250px" }}
      >
        <Line options={options} data={memoizedChartData} />
      </div>
    </div>
  );
};

// React.memo ilə export
export default React.memo(DailyRevenueChart);
