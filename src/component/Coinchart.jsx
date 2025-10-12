import { Line } from "react-chartjs-2";
import "chartjs-adapter-date-fns";
import { useEffect, useState } from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  Filler
);
const API_URL = import.meta.env.VITE_COIN_API_URL;
const CoinChart = ({ coinID }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const res = await fetch(
          `${API_URL}/${coinID}/market_chart?vs_currency=usd&days=30`
        );
        if (!res.ok) throw new Error("FAILED TO FETCH CHART DATA");
        const data = await res.json();
        const formattedData = {
          labels: data.prices.map((price) => new Date(price[0])),
          datasets: [
            {
              label: "Price in USD",
              data: data.prices.map((price) => price[1]),
              borderColor: "rgba(75, 192, 192, 1)",
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              fill: true,
              pointRadius: 0,
              tension: 0.1,
            },
          ],
        };
        setChartData(formattedData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [coinID]);
  return (
    <div className="coin-chart">
      {loading && <p>Loading chart...</p>}
      {error && <div className="error">{error}</div>}
      {chartData && (
        <Line
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: { position: "top" },
              title: { display: true, text: "30 Day Price Chart" },
            },
            scales: {
              x: {
                type: "time",
                time: { unit: "day" },
                title: { display: true, text: "Date" },
                ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 10 },
              },
              y: {
                ticks: {
                  callback: function (value) {
                    return "$" + value.toLocaleString();
                  },
                },
                title: { display: true, text: "Price (USD)" },
                beginAtZero: false,
              },
            },
          }}
        />
      )}
    </div>
  );
};

export default CoinChart;
