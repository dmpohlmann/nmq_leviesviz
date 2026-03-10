import { Chart } from 'chart.js/auto'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { OPTION_1, OPTION_2 } from '../data.js'
import { COLORS, alpha } from '../utils/colors.js'
import { chartCurrency } from '../utils/formatters.js'

export function createDiscountChart (canvasId) {
  const ctx = document.getElementById(canvasId)
  if (!ctx) return null

  return new Chart(ctx, {
    type: 'bar',
    plugins: [ChartDataLabels],
    data: {
      labels: ['Option 1 (Budget-First)', 'Option 2 (Flat 15%)'],
      datasets: [
        {
          label: 'Net Collected',
          data: [OPTION_1.lotTotal.net, OPTION_2.lotTotal.net],
          backgroundColor: [alpha(COLORS.option1, 0.85), alpha(COLORS.option2, 0.85)],
          borderColor: [COLORS.option1, COLORS.option2],
          borderWidth: 1,
          borderRadius: 4
        },
        {
          label: 'Discount Given',
          data: [OPTION_1.lotTotal.totalDisc, OPTION_2.lotTotal.totalDisc],
          backgroundColor: [alpha(COLORS.highlight, 0.7), alpha(COLORS.highlight, 0.7)],
          borderColor: [COLORS.highlight, COLORS.highlight],
          borderWidth: 1,
          borderRadius: 4
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2.2,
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
          anchor: 'center',
          align: 'center',
          font: {
            family: "'Roboto Mono', monospace",
            size: 12,
            weight: 700
          },
          color: '#fff',
          formatter: chartCurrency
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${chartCurrency(ctx.raw)}`,
            afterBody: (items) => {
              if (items.length > 0) {
                const idx = items[0].dataIndex
                const gross = idx === 0 ? OPTION_1.lotTotal.gross : OPTION_2.lotTotal.gross
                return `Gross: ${chartCurrency(gross)}`
              }
            }
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          max: 9000,
          ticks: {
            callback: (v) => chartCurrency(v),
            font: { family: "'Roboto Mono', monospace", size: 11 }
          },
          grid: { color: 'rgba(157, 154, 155, 0.15)' }
        },
        y: {
          stacked: true,
          ticks: {
            font: { family: "'Roboto', sans-serif", size: 12, weight: 500 }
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
