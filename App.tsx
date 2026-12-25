import { ScrollView, View, StyleSheet } from 'react-native'
import { StatusBar } from 'expo-status-bar'
import Intro from './src/components/Intro'
import Projects from './src/components/Projects'
import Footer from './src/components/Footer'
import { colors } from './src/theme'

export default function App() {
  return (
    <View style={styles.root}>
      <ScrollView>
        <Intro />
        <Projects />
        <Footer />
      </ScrollView>
      <StatusBar style="dark" />
    </View>
  )
}

const styles = StyleSheet.create({ root: { flex: 1, backgroundColor: colors.page } })
