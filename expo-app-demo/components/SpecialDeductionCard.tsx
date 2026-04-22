import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

export default function SpecialDeductionCard() {
  return (
    <View style={styles.wrapper}>
      {/* Section title */}
      <Text style={styles.sectionTitle}>重点服务推荐</Text>

      {/* Card */}
      <View style={styles.card}>
        {/* Header row */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <MaterialCommunityIcons name="fire" size={20} color="#FF6A00" />
            <Text style={styles.headerTitle}>专项附加扣除</Text>
          </View>
          <TouchableOpacity style={styles.policyLink}>
            <Text style={styles.policyLinkText}>相关政策</Text>
            <Text style={styles.policyLinkArrow}> {'>'}</Text>
          </TouchableOpacity>
        </View>

        {/* Highlight text */}
        <View style={styles.highlightRow}>
          <Text style={styles.highlightText}>您已填报 </Text>
          <Text style={styles.highlightNumber}>1</Text>
          <Text style={styles.highlightText}> 项专项附加扣除</Text>
        </View>

        {/* Buttons */}
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.btnWrap}>
            <LinearGradient
              colors={['#3B8BFF', '#1B6FE5']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientBtn}
            >
              <Text style={styles.btnText}>填报</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnWrap}>
            <LinearGradient
              colors={['#FFB84D', '#FF8C00']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.gradientBtn}
            >
              <Text style={styles.btnText}>我要查询</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  policyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  policyLinkText: {
    fontSize: 12,
    color: Colors.primary,
  },
  policyLinkArrow: {
    fontSize: 12,
    color: Colors.primary,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  highlightText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  highlightNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.primary,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 12,
  },
  btnWrap: {
    flex: 1,
  },
  gradientBtn: {
    borderRadius: 22,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
