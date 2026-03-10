// All data hardcoded from CTS43944 BGT Worksheet 2025-2026
// Scheme: Northmarque - CTS 43944
// 68 lots, 10 UOE each, Aggregate UOE: 680
// Financial year: 01-Aug-2025 to 31-Jul-2026

export const SCHEME = {
  name: 'Northmarque',
  cts: 'CTS 43944',
  lots: 68,
  uoePerLot: 10,
  financialYear: '2025-2026',
  fyStart: '01 August 2025',
  fyEnd: '31 July 2026'
}

// Budget totals (absolute, including discount + GST)
export const BUDGET = {
  adminNet: 339676,
  adminDiscount: 59953,
  adminGST: 39980,
  adminAbsolute: 439609,
  sinkingNet: 101500,
  sinkingDiscount: 17915,
  sinkingGST: 11947,
  sinkingAbsolute: 131362,
  totalAbsolute: 570971,
  totalNetTarget: 493103
}

// Budget breakdown - where admin fund money goes
export const BUDGET_BREAKDOWN = {
  insurance: 70700,
  buildingManager: 110000,
  legalFees: 45000,
  maintenanceGutters: 20000,
  maintenancePlumbing: 6000,
  maintenanceElectrical: 3000,
  maintenanceGardens: 3000,
  pestControl: 4000,
  managementFees: 13391, // Mgmt Fee 10,891 + Mgmt Fee Addl 2,500
  insuranceStampDuty: 7100,
  insuranceExcess: 30000,
  consultancy: 3500,
  auditFees: 2000,
  waterRates: 2500,
  softwareSupport: 1700,
  internet: 2000,
  taxBAS: 1600,
  telephone: 1020,
  other: 12165 // Remainder of admin items
}

// Sinking fund breakdown
export const SINKING_BREAKDOWN = {
  building: 80000,
  electricalSinking: 5500,
  fencingGates: 6000,
  gardens: 5000,
  treeRemoval: 5000
}

// Option 1: Budget-focused, varying ~13.6% effective discount
export const OPTION_1 = {
  name: 'Option 1',
  label: 'Budget-First',
  tagline: 'Levies calculated from the adopted budget',
  philosophy: 'Calculates levies from the adopted budget assuming all discounts are taken. Any discounts not taken become beneficial surplus for the body corporate. Remaining amounts are smoothed across Q2-Q4.',
  effectiveDiscountPct: 13.64,
  quarters: [
    {
      period: 'P1',
      label: 'Period 1',
      from: '01 Aug 2025',
      to: '30 Nov 2025',
      days: 122,
      admin: 1500,
      adminDisc: 225,
      adminNet: 1275,
      sinking: 600,
      sinkingDisc: 90,
      sinkingNet: 510,
      gross: 2100,
      totalDisc: 315,
      net: 1785
    },
    {
      period: 'Q2',
      label: 'Quarter 2',
      from: '01 Dec 2025',
      to: '31 Jan 2026',
      days: 62,
      admin: 1655,
      adminDisc: 218,
      adminNet: 1437,
      sinking: 445,
      sinkingDisc: 58,
      sinkingNet: 387,
      gross: 2100,
      totalDisc: 276,
      net: 1824
    },
    {
      period: 'Q3',
      label: 'Quarter 3',
      from: '01 Feb 2026',
      to: '30 Apr 2026',
      days: 89,
      admin: 1655,
      adminDisc: 218,
      adminNet: 1437,
      sinking: 445,
      sinkingDisc: 58,
      sinkingNet: 387,
      gross: 2100,
      totalDisc: 276,
      net: 1824
    },
    {
      period: 'Q4',
      label: 'Quarter 4',
      from: '01 May 2026',
      to: '31 Jul 2026',
      days: 92,
      admin: 1655,
      adminDisc: 218,
      adminNet: 1437,
      sinking: 445,
      sinkingDisc: 58,
      sinkingNet: 387,
      gross: 2100,
      totalDisc: 276,
      net: 1824
    }
  ],
  lotTotal: {
    admin: 6465,
    adminDisc: 879,
    adminNet: 5586,
    sinking: 1935,
    sinkingDisc: 264,
    sinkingNet: 1671,
    gross: 8400,
    totalDisc: 1143,
    net: 7257
  },
  schemeTotal: {
    admin: 439620,
    adminDisc: 59772,
    adminNet: 379848,
    sinking: 131580,
    sinkingDisc: 17952,
    sinkingNet: 113628,
    gross: 571200,
    totalDisc: 77724,
    net: 493476
  }
}

// Option 2 (originally Option 3): Flat 15% discount on everything including GST
export const OPTION_2 = {
  name: 'Option 2',
  label: 'Flat 15% Discount',
  tagline: 'Flat 15% discount applied to the total including GST',
  philosophy: 'A flat 15% discount is applied to the total levy amount including GST. While this gives each owner a larger discount, it mathematically cannot collect enough to fund the adopted budget, creating a guaranteed shortfall from day one.',
  effectiveDiscountPct: 15.00,
  quarters: [
    {
      period: 'P1',
      label: 'Period 1',
      from: '01 Aug 2025',
      to: '30 Nov 2025',
      days: 122,
      admin: 1500,
      adminDisc: 225,
      adminNet: 1275,
      sinking: 600,
      sinkingDisc: 90,
      sinkingNet: 510,
      gross: 2100,
      totalDisc: 315,
      net: 1785
    },
    {
      period: 'Q2',
      label: 'Quarter 2',
      from: '01 Dec 2025',
      to: '31 Jan 2026',
      days: 62,
      admin: 1655,
      adminDisc: 248,
      adminNet: 1407,
      sinking: 445,
      sinkingDisc: 66,
      sinkingNet: 379,
      gross: 2100,
      totalDisc: 314,
      net: 1786
    },
    {
      period: 'Q3',
      label: 'Quarter 3',
      from: '01 Feb 2026',
      to: '30 Apr 2026',
      days: 89,
      admin: 1655,
      adminDisc: 248,
      adminNet: 1407,
      sinking: 445,
      sinkingDisc: 66,
      sinkingNet: 379,
      gross: 2100,
      totalDisc: 314,
      net: 1786
    },
    {
      period: 'Q4',
      label: 'Quarter 4',
      from: '01 May 2026',
      to: '31 Jul 2026',
      days: 92,
      admin: 1655,
      adminDisc: 248,
      adminNet: 1407,
      sinking: 445,
      sinkingDisc: 66,
      sinkingNet: 379,
      gross: 2100,
      totalDisc: 314,
      net: 1786
    }
  ],
  lotTotal: {
    admin: 6465,
    adminDisc: 969,
    adminNet: 5496,
    sinking: 1935,
    sinkingDisc: 288,
    sinkingNet: 1647,
    gross: 8400,
    totalDisc: 1257,
    net: 7143
  },
  schemeTotal: {
    admin: 439620,
    adminDisc: 65892,
    adminNet: 373728,
    sinking: 131580,
    sinkingDisc: 19584,
    sinkingNet: 111996,
    gross: 571200,
    totalDisc: 85476,
    net: 485724
  }
}

// Derived comparison values
export const COMPARISON = {
  discountDiffPerLot: OPTION_2.lotTotal.totalDisc - OPTION_1.lotTotal.totalDisc, // $114
  netDiffPerLot: OPTION_1.lotTotal.net - OPTION_2.lotTotal.net, // $114
  schemeShortfall: BUDGET.totalNetTarget - OPTION_2.schemeTotal.net, // $7,379
  schemeSurplus: OPTION_1.schemeTotal.net - BUDGET.totalNetTarget, // $373
  option2SchemeShortfall: BUDGET.totalNetTarget - OPTION_2.schemeTotal.net // $7,379
}

// Historical levy data (per lot, paid on time)
export const HISTORY = {
  years: ['2023-24', '2024-25', '2025-26'],
  // Annual NET per lot (paid on time, standard levies only, excluding special contributions)
  annualNetPerLot: [
    4118.70, // 2023-24: 2 periods x $2,059.35 (Dec-Mar + Apr-Jul only, no Aug-Nov standard levy that year)
    6347.50, // 2024-25: $1,545.90 + $2,400.80 + $2,400.80 (paid on time)
    null      // 2025-26: splits into options
  ],
  // Annual NET per lot NOT paid on time
  annualGrossPerLot: [
    4118.70, // 2023-24: same (no discount structure that year for standard)
    8680.94, // 2024-25: $1,818.70 + $2,824.50 + $2,824.50 + special
    null
  ],
  // Special contributions per lot
  specialPerLot: [
    1213.24, // 2023-24: 2 x $606.62
    1213.24, // 2024-25: 2 x $606.62
    0         // 2025-26: none proposed
  ],
  // Total per lot including specials (paid on time)
  totalPaidOnTime: [
    5331.94, // 2023-24: $4,118.70 + $1,213.24
    7560.74, // 2024-25: $6,347.50 + $1,213.24
    null      // 2025-26: options
  ]
}
