// Scroll-triggered animations using Intersection Observer

const observedElements = new Set()

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      // Trigger chart render callbacks
      const chartId = entry.target.dataset.chart
      if (chartId && chartCallbacks.has(chartId)) {
        chartCallbacks.get(chartId)()
        chartCallbacks.delete(chartId)
      }
    }
  })
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
})

const chartCallbacks = new Map()

export function observeSection (element) {
  if (!observedElements.has(element)) {
    observedElements.add(element)
    observer.observe(element)
  }
}

export function onChartVisible (chartId, callback) {
  chartCallbacks.set(chartId, callback)
}

// Animated counter for metric cards
export function animateCounter (element, target, duration = 1500) {
  const start = performance.now()
  const startValue = 0
  const isNegative = target < 0
  const absTarget = Math.abs(target)

  function update (now) {
    const elapsed = now - start
    const progress = Math.min(elapsed / duration, 1)
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3)
    const current = Math.round(startValue + (absTarget - startValue) * eased)
    const formatted = new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(current)
    element.textContent = isNegative ? `-${formatted}` : formatted
    if (progress < 1) {
      requestAnimationFrame(update)
    }
  }

  requestAnimationFrame(update)
}

// Initialize all fade-in sections
export function initAnimations () {
  document.querySelectorAll('.section').forEach(section => {
    observeSection(section)
  })
}
