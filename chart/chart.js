const ctx = document.getElementById("myChart").getContext("2d");

const gradient = ctx.createLinearGradient(0, 0, 0, 400);
gradient.addColorStop(0, "rgba(59, 130, 246, 0.4)");
gradient.addColorStop(1, "rgba(59, 130, 246, 0)");

export const myChart = new Chart(ctx, {
  type: "line",

  data: {
    labels: [],

    datasets: [
      {
        data: [],

        borderColor: "#3b82f6",

        backgroundColor: gradient,

        fill: true,

        tension: 0.4,

        pointRadius: 0,

        borderWidth: 3,
      },
    ],
  },

  options: {
    responsive: true,
    interaction: {
      mode: "index",
      intersect: false,
    },

    animation: {
      duration: 1000,
      ease: "easeOutQuart",
    },

    maintainAspectRatio: false,

    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        enabled: true,
        callbacks: {
          label: function (context) {
            return `Temperature: ${context.parsed.y}°C`;
          },
        },
      },
    },

    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#90a1b9",
          font: {
            size: 14,
            weight: "bold",
          },
        },
      },

      y: {
        grid: {
          color: "rgba(148,163,184,0.2)",
          borderDash: [5, 5],
        },

        ticks: {
          display: false,
        },
      },
    },
  },
});

export function updateHourlyChart(chart, forecastData) {
  const nextHours = forecastData.list.slice(0, 8);

  const temps = nextHours.map((item) => Math.round(item.main.temp));
  const times = nextHours.map((item) => dayjs(item.dt_txt).format("hA"));

  chart.data.labels = times;
  chart.data.datasets[0].data = temps;

  chart.update();
}
