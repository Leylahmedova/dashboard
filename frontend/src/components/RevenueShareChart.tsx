import { Pie } from "react-chartjs-2";
import * as React from "react";

import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend, Title);

type Props = {
  labels: string[];
  revenueData: number[];
  totalRevenue: number;
  playCounts: number[];
  title: string;a
};

const backgroundColors = [
  "rgba(255, 99, 132, 0.8)",
  "rgba(54, 162, 235, 0.8)",
  "rgba(255, 206, 86, 0.8)",
  "rgba(75, 192, 192, 0.8)",
  "rgba(153, 102, 255, 0.8)",
  "rgba(255, 159, 64, 0.8)",
  "rgba(199, 199, 199, 0.8)",
  "rgba(200, 100, 100, 0.8)",
  "rgba(100, 200, 100, 0.8)",
  "rgba(100, 100, 200, 0.8)",
  "rgba(200, 200, 100, 0.8)",
];

export default React.memo(function RevenueShareChart({
  labels,
  revenueData,
  totalRevenue,
  playCounts,
  title,
}: Props) {
  if (!revenueData || revenueData.length === 0) {
    return (
      <div
        style={{
          height: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        No data
      </div>
    );
  }

  const data = {
    labels,
    datasets: [
      {
        label: "Revenue",
        data: revenueData,
        backgroundColor: backgroundColors.slice(0, labels.length),
        borderColor: backgroundColors
          .slice(0, labels.length)
          .map((c) => c.replace("0.8", "1")),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right" as const,
      },
      title: {
        text: title,
        font: { size: 16 },

        padding: {
          bottom: 20,
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const index = context.dataIndex;
            const label = context.label || "";
            const revenueValue = context.parsed || 0;
            const playCountValue = playCounts[index] || 0;

            const percentage =
              totalRevenue > 0
                ? ((revenueValue / totalRevenue) * 100).toFixed(2)
                : (0).toFixed(2);

            const lines = [
              `${label}`,
              `Revenue: ${revenueValue.toLocaleString()} $ (${percentage}%)`,
              `Playcount: ${playCountValue.toLocaleString()}`,
            ];

            return lines;
          },

          title: (context: any) => {
            return context[0].label;
          },
        },
      },
    },
  };

  return (
    <div style={{ width: "500px", height: "250px" }}>
      <Pie data={data} options={options} />
    </div>
  );
});
