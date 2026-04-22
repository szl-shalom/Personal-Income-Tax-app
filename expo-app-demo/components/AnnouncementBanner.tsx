import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function AnnouncementBanner() {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.7}>
      <View style={styles.iconWrap}>
        <Ionicons name="volume-medium" size={18} color="#D46B08" />
      </View>
      <Text style={styles.text} numberOfLines={1}>
        人所得税综合所得汇算清缴预约办理时间的通告
      </Text>
      <Ionicons name="chevron-forward" size={16} color="#D46B08" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7E6',
    marginHorizontal: 16,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  iconWrap: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFE7BA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    flex: 1,
    fontSize: 13,
    color: '#D46B08',
  },
});
