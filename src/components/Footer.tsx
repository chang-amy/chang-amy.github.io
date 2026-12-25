import { StyleSheet, Text, View } from 'react-native'
import { colors, layout, textBase } from '../theme'
import { SITE } from '../data/content'
import { linkProps } from '../link'

export default function Footer() {
  return (
    <View style={styles.wrap} role="contentinfo">
      <Text style={styles.text}>
        <Text style={styles.link} {...linkProps(`mailto:${SITE.email}`)}>email me</Text>
        {'  ·  '}
        <Text style={styles.link} {...linkProps(SITE.github)}>github</Text>
      </Text>
      <Text style={[styles.text, styles.copyright]}>{SITE.copyright}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: colors.introBg, alignItems: 'center', paddingVertical: 40, paddingHorizontal: layout.gutter },
  text: { ...textBase, fontSize: 14, textAlign: 'center' },
  link: { color: colors.accent, textDecorationLine: 'underline' },
  copyright: { marginTop: 16 },
})
