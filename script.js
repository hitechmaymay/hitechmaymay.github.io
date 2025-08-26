// script.js
const ctx = document.getElementById('barChart').getContext('2d');
const barChart = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['1', '2', '3', '4', '5', '6', '7'],
    datasets: [
      {
        label: 'Phần đỏ',
        data: [3000, 5000, 7000, 4000, 6000, 8000, 9000],
        backgroundColor: 'rgba(255, 99, 132, 0.7)',
        stack: 'Stack 0',
      },
      {
        label: 'Phần xanh',
        data: [8000, 9000, 10000, 11000, 9500, 10500, 11500],
        backgroundColor: 'rgba(54, 162, 235, 0.7)',
        stack: 'Stack 0',
      }
    ]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 23500,
        ticks: {
          stepSize: 5875
        }
      }
    }
  }
});
