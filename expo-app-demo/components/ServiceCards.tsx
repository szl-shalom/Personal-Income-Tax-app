import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';

const SERVICES = [
  {
    title: '综合所得年度\n汇算',
    desc: '申报与查询综合所\n得年度汇算',
    link: '去申报',
    iconBg: Colors.iconBlueBg,
    iconColor: Colors.primary,
    iconName: 'file-document-outline' as const,
    route: null, // 暂未实现
  },
  {
    title: '收入纳税明细',
    desc: '查看个人所得税纳\n税明细',
    link: '去查询',
    iconBg: Colors.iconPurpleBg,
    iconColor: Colors.iconPurple,
    iconName: 'cash-multiple' as const,
    route: '/income-tax',
  },
  {
    title: '纳税记录开具',
    desc: '生成或查看纳税记\n录',
    link: '去开具',
    iconBg: Colors.iconTealBg,
    iconColor: Colors.iconTeal,
    iconName: 'file-certificate-outline' as const,
    route: null, // 暂未实现
  },
  {
    title: '更多功能',
    desc: '设置在首页展示的\n常用功能入口',
    link: '去使用',
    iconBg: Colors.iconBlueBg,
    iconColor: Colors.primary,
    iconName: 'view-grid-outline' as const,
    route: null, // 暂未实现
  },
];

export default function ServiceCards() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const cardWidth = (width - 32 - 36) / 2.5;

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
      style={styles.scroll}
    >
      {SERVICES.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[styles.card, { width: cardWidth }]}
          activeOpacity={0.7}
          onPress={() => item.route ? router.push(item.route as any) : null}
        >
          <View style={[styles.iconCircle, { backgroundColor: item.iconBg }]}>
            <MaterialCommunityIcons name={item.iconName} size={24} color={item.iconColor} />
          </View>
          <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.cardDesc} numberOfLines={2}>{item.desc}</Text>
          <Text style={styles.cardLink}>{item.link}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginTop: 16,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
    lineHeight: 20,
  },
  cardDesc: {
    fontSize: 12,
    color: Colors.textTertiary,
    lineHeight: 17,
    marginBottom: 10,
    flex: 1,
  },
  cardLink: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },
});
