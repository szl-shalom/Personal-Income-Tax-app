import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

export default function AnnualTaxCard() {
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={['#4DA2FF', '#2B7BF5', '#1B5FD9']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Top right link */}
        <TouchableOpacity style={styles.topLink}>
          <Text style={styles.topLinkText}>进入专题页</Text>
          <Text style={styles.topLinkArrow}> {'>'}</Text>
        </TouchableOpacity>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.textContent}>
            <Text style={styles.title}>2025综合所得年度汇算</Text>
            <Text style={styles.subtitle}>您已提交申报并完成税款缴纳</Text>
            <TouchableOpacity style={styles.btn}>
              <Text style={styles.btnText}>查看记录</Text>
            </TouchableOpacity>
          </View>

          {/* Right illustration placeholder */}
          <View style={styles.illustration}>
            <MaterialCommunityIcons name="file-document-edit-outline" size={70} color="rgba(255,255,255,0.2)" />
            <MaterialCommunityIcons
              name="account-search-outline"
              size={40}
              color="rgba(255,255,255,0.15)"
              style={{ position: 'absolute', bottom: 0, right: -5 }}
            />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    marginTop: 12,
  },
  card: {
    borderRadius: 12,
    padding: 16,
    paddingTop: 12,
    minHeight: 160,
  },
  topLink: {
    flexDirection: 'row',
    alignSelf: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  topLinkText: {
    color: Colors.white,
    fontSize: 12,
  },
  topLinkArrow: {
    color: Colors.white,
    fontSize: 12,
  },
  content: {
    flexDirection: 'row',
    marginTop: 12,
    flex: 1,
  },
  textContent: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 16,
  },
  btn: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    alignSelf: 'flex-start',
  },
  btnText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  illustration: {
    width: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
