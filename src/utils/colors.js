// Northmarque brand palette
export const COLORS = {
  // Base
  logoGreen: '#384741',
  darkGrey: '#414042',
  grey: '#9D9A9B',
  green: '#6A7D70',
  yellow: '#E4C071',
  pink: '#E68E8A',

  // Complementary
  navy: '#2C3E50',
  slateBlue: '#5B7B8A',
  cream: '#F7F3EB',
  ivory: '#FFFDF5',
  burgundy: '#7A3B4E',
  terracotta: '#C47B5A',
  sage: '#A8BFA8',

  // Functional aliases
  option1: '#6A7D70',
  option1Light: '#A8BFA8',
  option2: '#C47B5A',
  option2Light: '#E68E8A',
  danger: '#7A3B4E',
  highlight: '#E4C071',
  neutral: '#2C3E50',
  secondary: '#5B7B8A'
}

export function alpha (hex, opacity) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${opacity})`
}
