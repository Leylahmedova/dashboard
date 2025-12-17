import { Bar } from "react-chartjs-2";
import * as React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

type Props = {
  labels: string[];
  clicksData: number[];
};

export default React.memo(function DailyClicksChart({
  labels,
  clicksData,
}: Props) {
  if (!clicksData || clicksData.length === 0) {
    return <div>No data</div>;
  }

  const minClickValue = Math.min(...clicksData);

  const yAxisMin = Math.floor(minClickValue / 1000000) * 1000000;

  const data = {
    labels,
    datasets: [
      {
        label: "Total Daily Clicks",
        data: clicksData,
        backgroundColor: "rgba(53, 162, 235, 0.8)",
        borderColor: "rgba(53, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Daily Clicks (Last 60 Days)",
        font: {
          size: 16,
        },
      },
    },
    scales: {
      x: {
        type: "category" as const,
        title: {
          display: true,
          text: "Date (Last 60 Days)",
        },
      },
      y: {
        title: {
          display: true,
          text: "Click Count",
        },
        beginAtZero: false,
        min: yAxisMin,
      },
    },
  };

  return (
    <div style={{ width: "100%", height: "300px" }}>
      <Bar options={options} data={data} />
    </div>
  );
});
