import { Image, Pressable, StyleSheet, Text, View, type PressableStateCallbackType, type ViewStyle } from 'react-native'
import { colors, textBase } from '../theme'
import type { Project } from '../data/content'
import { linkProps } from '../link'

// tallest an image may be, as a multiple of the card width; taller images are cropped to their top
const MAX_HEIGHT_RATIO = 1.15

// react-native-web adds `hovered` to the state Pressable passes to its style function
type PressState = PressableStateCallbackType & { hovered?: boolean }

type Props = {
  project: Project
  style?: ViewStyle
  // scale the image up to the card width; otherwise it only ever scales down
  fill?: boolean
}

export default function ProjectCard({ project: p, style, fill = false }: Props) {
  return (
    <Pressable {...linkProps(p.href)} style={({ hovered }: PressState) => [styles.card, style, hovered && styles.hover]}>
      {p.image && <CardImage image={p.image} fill={fill} />}
      <View style={styles.body}>
        <Text style={styles.title}>{p.title}</Text>
        <Text style={styles.text}>{p.summary}</Text>
        <Text style={[styles.text, styles.paragraph]}>{p.description}</Text>
        <Text style={[styles.text, styles.paragraph]}>Skills: {p.skills}</Text>
      </View>
    </Pressable>
  )
}

// Sized with aspect ratios rather than a measured width, so the card has its final height on the
// first render: no blank frame and no layout shift while it waits for onLayout.
function CardImage({ image, fill }: { image: NonNullable<Project['image']>; fill: boolean }) {
  const ratio = image.width / image.height
  const tooTall = ratio < 1 / MAX_HEIGHT_RATIO
  return (
    <View
      style={[
        styles.imageFrame,
        { backgroundColor: image.background },
        tooTall && { aspectRatio: 1 / MAX_HEIGHT_RATIO },
      ]}
    >
      {/* decorative: the card's title already names it */}
      <Image source={image.source} style={[styles.image, { aspectRatio: ratio }, !fill && { maxWidth: image.width }]} />
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.page,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
    boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
  },
  hover: { boxShadow: '0 4px 18px rgba(0,0,0,0.28)' },
  imageFrame: { width: '100%', overflow: 'hidden' },
  // height auto overrides the pixel height react-native-web takes from the file, so aspectRatio sets it;
  // flexShrink 0 keeps a too-tall image full size so the frame crops it rather than squeezing it
  image: { width: '100%', height: 'auto', flexShrink: 0, alignSelf: 'center' },
  body: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 28 },
  title: { ...textBase, fontSize: 25, lineHeight: 35, fontWeight: '700', marginBottom: 8 },
  text: { ...textBase, fontSize: 14, lineHeight: 19.6 },
  // a blank line's worth of space between paragraphs
  paragraph: { marginTop: 19.6 },
})
