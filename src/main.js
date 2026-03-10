import './style/variables.css'
import './style/base.css'
import './style/layout.css'
import './style/components.css'
import './style/charts.css'

import { createQuarterlyChart } from './charts/quarterlyComparison.js'
import { createDiscountChart } from './charts/discountTradeoff.js'
import { createShortfallChart } from './charts/budgetShortfall.js'
import { createTrendChart } from './charts/yearOnYear.js'
import { createBreakdownChart } from './charts/budgetBreakdown.js'
import { animateCounter, onChartVisible, initAnimations } from './utils/animations.js'

// Chart instances (created lazily on scroll)
const charts = {}

// Map of chart IDs to their creation functions and canvas IDs
const chartRegistry = {
  quarterly: { create: createQuarterlyChart, canvas: 'chart-quarterly' },
  discount: { create: createDiscountChart, canvas: 'chart-discount' },
  shortfall: { create: createShortfallChart, canvas: 'chart-shortfall' },
  trend: { create: createTrendChart, canvas: 'chart-trend' },
  breakdown: { create: createBreakdownChart, canvas: 'chart-breakdown' }
}

// Register chart creation callbacks (triggered by scroll into view)
Object.entries(chartRegistry).forEach(([id, { create, canvas }]) => {
  onChartVisible(id, () => {
    if (!charts[id]) {
      charts[id] = create(canvas)
    }
  })
})

// Animated counter cards (triggered when summary section is visible)
function initCounters () {
  const counterElements = document.querySelectorAll('[data-counter]')
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.counter, 10)
        animateCounter(entry.target, target, 1800)
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.5 })

  counterElements.forEach(el => observer.observe(el))
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initAnimations()
  initCounters()
})
