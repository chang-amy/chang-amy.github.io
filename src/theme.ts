export const colors = {
  text: '#333333',
  body: '#000000',
  accent: '#3A5F9B',
  introBg: '#E5F0FE',
  page: '#FFFFFF',
}

export const fontFamily = 'Helvetica, Arial, sans-serif'

// shared by every text style; spread it in and add size and weight
export const textBase = { fontFamily, color: colors.text }

export const layout = {
  // widest the content column gets
  maxWidth: 1100,
  // space at the screen edges and between cards
  gutter: 24,
}

// window widths, in px, where the layout changes
export const breakpoints = {
  introRow: 800,
  twoColumns: 640,
  threeColumns: 1000,
}
