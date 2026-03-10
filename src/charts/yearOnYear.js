import { Chart } from 'chart.js/auto'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { HISTORY, OPTION_1, OPTION_2 } from '../data.js'
import { COLORS, alpha } from '../utils/colors.js'
import { chartCurrency } from '../utils/formatters.js'

export function createTrendChart (canvasId) {
  const ctx = document.getElementById(canvasId)
  if (!ctx) return null

  // Labels: 3 years plus the two option endpoints
  const labels = ['2023-24', '2024-25', '2025-26\nOption 1', '2025-26\nOption 2']

  // Standard levies (NET, paid on time, excluding specials)
  const standardLevies = [
    HISTORY.annualNetPerLot[0],
    HISTORY.annualNetPerLot[1],
    OPTION_1.lotTotal.net,
    OPTION_2.lotTotal.net
  ]

  // Special contributions overlay
  const specialContribs = [
    HISTORY.specialPerLot[0],
    HISTORY.specialPerLot[1],
    0,
    0
  ]

  return new Chart(ctx, {
    type: 'bar',
    plugins: [ChartDataLabels],
    data: {
      labels,
      datasets: [
        {
          type: 'bar',
          label: 'Standard Levies (Net)',
          data: standardLevies,
          backgroundColor: [
            alpha(COLORS.navy, 0.7),
            alpha(COLORS.navy, 0.7),
            alpha(COLORS.option1, 0.85),
            alpha(COLORS.option2, 0.85)
          ],
          borderColor: [
            COLORS.navy,
            COLORS.navy,
            COLORS.option1,
            COLORS.option2
          ],
          borderWidth: 1,
          borderRadius: 4,
          order: 2
        },
        {
          type: 'bar',
          label: 'Special Contributions',
          data: specialContribs,
          backgroundColor: alpha(COLORS.highlight, 0.75),
          borderColor: COLORS.highlight,
          borderWidth: 1,
          borderRadius: 4,
          order: 1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 1.8,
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
          formatter: (value) => {
            if (value === 0) return ''
            return chartCurrency(value)
          }
        },
        tooltip: {
          callbacks: {
            afterBody: (items) => {
              const idx = items[0].dataIndex
              const total = standardLevies[idx] + specialContribs[idx]
              return `Total per lot: ${chartCurrency(total)}`
            }
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          ticks: {
            font: { family: "'Roboto', sans-serif", size: 12, weight: 500 },
            maxRotation: 0
          },
          grid: { display: false }
        },
        y: {
          stacked: true,
          beginAtZero: true,
          ticks: {
            callback: (v) => chartCurrency(v),
            font: { family: "'Roboto Mono', monospace", size: 11 }
          },
          grid: { color: 'rgba(157, 154, 155, 0.15)' }
        }
      },
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      }
    }
  })
}
