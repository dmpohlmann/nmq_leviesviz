import { Chart } from 'chart.js/auto'
import ChartDataLabels from 'chartjs-plugin-datalabels'
import { BUDGET_BREAKDOWN, SINKING_BREAKDOWN } from '../data.js'
import { COLORS, alpha } from '../utils/colors.js'
import { chartCurrency } from '../utils/formatters.js'

export function createBreakdownChart (canvasId) {
  const ctx = document.getElementById(canvasId)
  if (!ctx) return null

  // Aggregate admin into meaningful categories
  const adminInsurance = BUDGET_BREAKDOWN.insurance + BUDGET_BREAKDOWN.insuranceStampDuty + BUDGET_BREAKDOWN.insuranceExcess
  const adminBuildingMgr = BUDGET_BREAKDOWN.buildingManager
  const adminLegal = BUDGET_BREAKDOWN.legalFees
  const adminMaintenance = BUDGET_BREAKDOWN.maintenanceGutters +
    BUDGET_BREAKDOWN.maintenancePlumbing +
    BUDGET_BREAKDOWN.maintenanceElectrical +
    BUDGET_BREAKDOWN.maintenanceGardens +
    BUDGET_BREAKDOWN.pestControl
  const adminOther = BUDGET_BREAKDOWN.managementFees +
    BUDGET_BREAKDOWN.consultancy +
    BUDGET_BREAKDOWN.auditFees +
    BUDGET_BREAKDOWN.waterRates +
    BUDGET_BREAKDOWN.softwareSupport +
    BUDGET_BREAKDOWN.internet +
    BUDGET_BREAKDOWN.taxBAS +
    BUDGET_BREAKDOWN.telephone +
    BUDGET_BREAKDOWN.other

  const sinkingTotal = Object.values(SINKING_BREAKDOWN).reduce((a, b) => a + b, 0)

  const data = [
    adminInsurance,
    adminBuildingMgr,
    adminLegal,
    adminMaintenance,
    adminOther,
    sinkingTotal
  ]

  const labels = [
    'Insurance & Related',
    'Building Manager',
    'Legal Fees',
    'Maintenance',
    'Admin & Other',
    'Sinking Fund (Capital Works)'
  ]

  const bgColors = [
    COLORS.navy,
    COLORS.slateBlue,
    COLORS.burgundy,
    COLORS.green,
    COLORS.grey,
    COLORS.highlight
  ]

  return new Chart(ctx, {
    type: 'doughnut',
    plugins: [ChartDataLabels],
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: bgColors.map(c => alpha(c, 0.85)),
        borderColor: bgColors,
        borderWidth: 2,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 1.4,
      cutout: '45%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            pointStyle: 'circle',
            padding: 16,
            font: { family: "'Roboto', sans-serif", size: 12 },
            generateLabels: (chart) => {
              const datasets = chart.data.datasets[0]
              return chart.data.labels.map((label, i) => ({
                text: `${label}: ${chartCurrency(datasets.data[i])}`,
                fillStyle: datasets.backgroundColor[i],
                strokeStyle: datasets.borderColor[i],
                lineWidth: 2,
                hidden: false,
                index: i,
                pointStyle: 'circle'
              }))
            }
          }
        },
        datalabels: {
          color: '#fff',
          font: {
            family: "'Roboto Mono', monospace",
            size: 11,
            weight: 700
          },
          formatter: (value, ctx) => {
            const total = ctx.dataset.data.reduce((a, b) => a + b, 0)
            const pct = ((value / total) * 100).toFixed(0)
            return pct >= 5 ? `${pct}%` : ''
          }
        },
        tooltip: {
          callbacks: {
            label: (ctx) => {
              const total = ctx.dataset.data.reduce((a, b) => a + b, 0)
              const pct = ((ctx.raw / total) * 100).toFixed(1)
              return ` ${ctx.label}: ${chartCurrency(ctx.raw)} (${pct}%)`
            }
          }
        }
      },
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      }
    }
  })
}
