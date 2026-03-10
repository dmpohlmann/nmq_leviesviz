import { Chart } from 'chart.js/auto'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import annotationPlugin from 'chartjs-plugin-annotation'
import { OPTION_1, OPTION_2, BUDGET } from '../data.js'
import { COLORS, alpha } from '../utils/colors.js'
import { chartCurrency } from '../utils/formatters.js'

Chart.register(annotationPlugin)

export function createShortfallChart (canvasId) {
  const ctx = document.getElementById(canvasId)
  if (!ctx) return null

  const target = BUDGET.totalNetTarget

  return new Chart(ctx, {
    type: 'bar',
    plugins: [ChartDataLabels],
    data: {
      labels: ['Option 1 (Budget-First)', 'Option 2 (Flat 15%)'],
      datasets: [
        {
          label: 'Total Scheme Revenue (Net)',
          data: [OPTION_1.schemeTotal.net, OPTION_2.schemeTotal.net],
          backgroundColor: [alpha(COLORS.option1, 0.85), alpha(COLORS.option2, 0.85)],
          borderColor: [COLORS.option1, COLORS.option2],
          borderWidth: 2,
          borderRadius: 4,
          barThickness: 48
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2.4,
      plugins: {
        legend: { display: false },
        annotation: {
          annotations: {
            budgetLine: {
              type: 'line',
              xMin: target,
              xMax: target,
              borderColor: COLORS.navy,
              borderWidth: 2,
              borderDash: [8, 4],
              label: {
                display: true,
                content: `Budget Target: ${chartCurrency(target)}`,
                position: 'start',
                backgroundColor: alpha(COLORS.navy, 0.9),
                color: '#fff',
                font: {
                  family: "'Roboto Mono', monospace",
                  size: 11,
                  weight: 600
                },
                padding: { top: 4, bottom: 4, left: 8, right: 8 },
                borderRadius: 4
              }
            }
          }
        },
        datalabels: {
          anchor: 'end',
          align: 'right',
          offset: 8,
          font: {
            family: "'Roboto Mono', monospace",
            size: 13,
            weight: 700
          },
          color: (ctx) => {
            return ctx.dataIndex === 0 ? COLORS.option1 : COLORS.danger
          },
          formatter: (value, ctx) => {
            const diff = value - target
            const sign = diff >= 0 ? '+' : ''
            return `${chartCurrency(value)} (${sign}${chartCurrency(diff)})`
          }
        },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const diff = ctx.raw - target
              const sign = diff >= 0 ? '+' : ''
              return `Revenue: ${chartCurrency(ctx.raw)} (${sign}${chartCurrency(diff)} vs budget)`
            }
          }
        }
      },
      scales: {
        x: {
          min: 480000,
          max: 500000,
          ticks: {
            callback: (v) => chartCurrency(v),
            font: { family: "'Roboto Mono', monospace", size: 10 },
            maxTicksLimit: 6
          },
          grid: { color: 'rgba(157, 154, 155, 0.12)' }
        },
        y: {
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
