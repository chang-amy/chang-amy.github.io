import { StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import { breakpoints, colors, layout, textBase } from '../theme'
import { HIGHLIGHTED, PROJECTS, RESEARCH, type Project } from '../data/content'
import ProjectCard from './ProjectCard'

type Section = {
  title: string
  projects: Project[]
  // featured sections put all their cards in one row with images filling the card width
  featured?: boolean
}

const SECTIONS: Section[] = [
  { title: 'Highlighted Work', projects: HIGHLIGHTED, featured: true },
  { title: 'Research', projects: RESEARCH, featured: true },
  { title: 'Additional Work', projects: PROJECTS },
]

export default function Projects() {
  const { width } = useWindowDimensions()
  const columns = width >= breakpoints.threeColumns ? 3 : width >= breakpoints.twoColumns ? 2 : 1
  return (
    <View style={styles.wrap}>
      {SECTIONS.map(({ title, projects, featured }) => (
        <View key={title} style={styles.section}>
          <Text style={styles.h2} role="heading" aria-level={2}>{title}</Text>
          <CardGrid
            projects={projects}
            columns={featured && columns > 1 ? projects.length : columns}
            fill={featured}
          />
        </View>
      ))}
    </View>
  )
}

// Lays cards out in rows rather than columns, so the cards in a row stretch to share a bottom edge.
// A short last row is padded with empty cells to keep its cards the same width as the rest.
function CardGrid({ projects, columns, fill }: { projects: Project[]; columns: number; fill?: boolean }) {
  const rows: Project[][] = []
  for (let i = 0; i < projects.length; i += columns) rows.push(projects.slice(i, i + columns))
  return (
    <View style={styles.grid}>
      {rows.map((row, i) => (
        <View key={i} style={styles.row}>
          {row.map(p => <ProjectCard key={p.title} project={p} style={styles.cell} fill={fill} />)}
          {Array.from({ length: columns - row.length }, (_, j) => <View key={`gap-${j}`} style={styles.cell} />)}
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.page, paddingHorizontal: layout.gutter, paddingTop: 16 },
  section: { width: '100%', maxWidth: layout.maxWidth, alignSelf: 'center', marginBottom: 32 },
  h2: { ...textBase, fontSize: 40, lineHeight: 56, textAlign: 'center', fontWeight: '700', marginBottom: 32 },
  grid: { width: '100%' },
  row: { flexDirection: 'row', alignItems: 'stretch', gap: layout.gutter },
  cell: { flex: 1 },
})
