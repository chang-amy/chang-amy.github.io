import type { ReactNode } from 'react'
import { Image, StyleSheet, Text, View, useWindowDimensions } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { breakpoints, colors, layout, textBase } from '../theme'
import { PHOTO } from '../data/content'

const PHOTO_SIZE = 405
const PHOTO_SIZE_NARROW = 300

// bold, accent-colored emphasis
const B = ({ children }: { children: ReactNode }) => <Text style={styles.em}>{children}</Text>

export default function Intro() {
  const { width } = useWindowDimensions()
  const wide = width >= breakpoints.introRow
  const photo = wide ? PHOTO_SIZE : Math.min(PHOTO_SIZE_NARROW, width - 2 * layout.gutter)
  return (
    <View style={styles.wrap}>
      <View style={[styles.row, wide && styles.rowWide]}>
        <Image
          source={PHOTO}
          accessibilityLabel="Amy Chang"
          style={[styles.photo, { width: photo, height: photo, borderRadius: photo / 2 }]}
        />
        <View style={[styles.copy, wide && styles.copyWide]}>
          <Text style={[styles.h1, !wide && styles.h1Narrow]} role="heading" aria-level={1}>
            Hi there! I&apos;m <Text style={styles.accent}>Amy.</Text>
          </Text>
          <Text style={styles.p}>
            I&apos;m currently at <B>Stanford University</B> pursuing my masters in computer science with a
            concentration in <B>Security</B>. My undergrad was also in computer science, with a concentration in{' '}
            <B>Human-Computer Interaction</B>.
          </Text>
          <Text style={styles.p}>
            I&apos;m motivated by <B>applying design thinking skills to create joyful experiences.</B> That means
            applying my background in user research and rapid-prototyping to create ethical, accessible, and
            impactful solutions.
          </Text>
        </View>
      </View>
      <Svg width="100%" height={72} viewBox="0 0 1000 72" preserveAspectRatio="none" style={styles.wave}>
        <Path d="M0 30 C 250 -10, 500 70, 1000 0 L1000 72 L0 72 Z" fill={colors.page} />
      </Svg>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.introBg },
  row: { alignItems: 'center', paddingHorizontal: layout.gutter, paddingTop: 48, paddingBottom: 96 },
  rowWide: { flexDirection: 'row', justifyContent: 'center', maxWidth: layout.maxWidth, alignSelf: 'center', width: '100%' },
  photo: { borderWidth: 4, borderColor: colors.page },
  copy: { flexShrink: 1, flex: 1, marginTop: 24, maxWidth: 640 },
  copyWide: { marginLeft: 64 },
  h1: { ...textBase, fontSize: 60, lineHeight: 78, fontWeight: '700' },
  h1Narrow: { fontSize: 40, lineHeight: 52 },
  p: { ...textBase, fontSize: 22, lineHeight: 30.8, color: colors.body, marginTop: 20 },
  accent: { color: colors.accent },
  em: { fontWeight: '700', color: colors.accent },
  wave: { position: 'absolute', bottom: -1, left: 0, right: 0 },
})
