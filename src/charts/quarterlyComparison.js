import { Chart } from 'chart.js/auto'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { OPTION_1, OPTION_2 } from '../data.js'
import { COLORS, alpha } from '../utils/colors.js'
import { chartCurrency } from '../utils/formatters.js'

export function createQuarterlyChart (canvasId) {
  const ctx = document.getElementById(canvasId)
  if (!ctx) return null

  const labels = OPTION_1.quarters.map(q => q.period)
  const opt1Data = OPTION_1.quarters.map(q => q.net)
  const opt2Data = OPTION_2.quarters.map(q => q.net)

  return new Chart(ctx, {
    type: 'bar',
    plugins: [ChartDataLabels],
    data: {
      labels,
      datasets: [
        {
          label: 'Option 1 (Budget-First)',
          data: opt1Data,
          backgroundColor: alpha(COLORS.option1, 0.85),
          borderColor: COLORS.option1,
          borderWidth: 1,
          borderRadius: 4
        },
        {
          label: 'Option 2 (Flat 15%)',
          data: opt2Data,
          backgroundColor: alpha(COLORS.option2, 0.85),
          borderColor: COLORS.option2,
          borderWidth: 1,
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 1.8,
      interaction: {
        intersect: false,
        mode: 'index'
      },
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            pointStyle: 'rectRounded',
            padding: 20,
            font: { family: "'Roboto', sans-serif", size: 13 }
          }
        },
        datalabels: {
          anchor: 'end',
          align: 'top',
          offset: 2,
          font: {
            family: "'Roboto Mono', monospace",
            size: 11,
            weight: 600
          },
          color: COLORS.darkGrey,
          formatter: chartCurrency
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${chartCurrency(ctx.raw)}`
          }
        }
      },
      scales: {
        y: {
          min: 1700,
          max: 1900,
          ticks: {
            callback: (v) => chartCurrency(v),
            font: { family: "'Roboto Mono', monospace", size: 11 }
          },
          grid: {
            color: 'rgba(157, 154, 155, 0.15)'
          }
        },
        x: {
          ticks: {
            font: { family: "'Roboto', sans-serif", size: 13, weight: 500 }
          },
          grid: { display: false }
        }
      },
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      }
    }
  })
}
