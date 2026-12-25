import { Linking, Platform } from 'react-native'

// Props that make a Text, View or Pressable a link opening `url` in a new tab. On web they render
// a real <a href>, so the link can be middle-clicked, copied and followed by search engines;
// native has no anchors, so it opens the URL on press instead.
export function linkProps(url: string) {
  return Platform.OS === 'web'
    ? { href: url, hrefAttrs: { target: '_blank', rel: 'noopener noreferrer' } }
    : { role: 'link' as const, onPress: () => Linking.openURL(url) }
}
