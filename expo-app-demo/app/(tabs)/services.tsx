import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/colors';

export default function ServicesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>办&查</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.pageBg },
  text: { fontSize: 18, color: Colors.textSecondary },
});
