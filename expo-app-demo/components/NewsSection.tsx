import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

const TABS = ['警示案例', '通知公告', '热点问题', '政策解读'];

const ARTICLES_BY_TAB: Record<number, Article[]> = {
  0: [
    {
      title: '办理汇算想便捷 APP密码要记牢',
      date: '2025-02-28',
      layout: 'text-left',
      iconName: 'file-document-outline',
      iconBg: '#E6F4FF',
      iconColor: '#1677FF',
    },
    {
      title: '获取退税想及时 准确卡号必须有',
      date: '2025-02-28',
      layout: 'text-left',
      iconName: 'account-voice',
      iconBg: '#E6F4FF',
      iconColor: '#1677FF',
    },
    {
      title: '未依法办理个人所得税综合所得汇算清缴案件',
      date: '2024-03-15',
      layout: 'image-left',
      iconName: 'file-certificate-outline',
      iconBg: '#FFF1F0',
      iconColor: '#FF4D4F',
    },
    {
      title: '未在法定期限内办理综合所得汇算清缴、虚假填报子女教育专项附加扣除案件',
      date: '2024-03-15',
      layout: 'image-left',
      iconName: 'shield-alert-outline',
      iconBg: '#F0F5FF',
      iconColor: '#2F54EB',
    },
  ],
  1: [
    { title: '关于优化个人所得税预约办税服务通知', date: '2025-03-01', layout: 'text-left', iconName: 'bell-outline', iconBg: '#E6F4FF', iconColor: '#1677FF' },
  ],
  2: [
    { title: '如何办理综合所得年度汇算？', date: '2025-01-15', layout: 'text-left', iconName: 'help-circle-outline', iconBg: '#E6F4FF', iconColor: '#1677FF' },
  ],
  3: [
    { title: '个人所得税专项附加扣除政策解读', date: '2025-02-01', layout: 'text-left', iconName: 'book-open-outline', iconBg: '#E6F4FF', iconColor: '#1677FF' },
  ],
};

interface Article {
  title: string;
  date: string;
  layout: 'text-left' | 'image-left';
  iconName: keyof typeof MaterialCommunityIcons.glyphMap;
  iconBg: string;
  iconColor: string;
}

export default function NewsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const articles = ARTICLES_BY_TAB[activeTab] || [];

  return (
    <View style={styles.wrapper}>
      {/* Tab headers */}
      <View style={styles.tabRow}>
        {TABS.map((tab, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setActiveTab(index)}
            style={styles.tabItem}
          >
            <Text style={[styles.tabText, index === activeTab && styles.tabTextActive]}>
              {tab}
            </Text>
            {index === activeTab && <View style={styles.tabIndicator} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Articles */}
      <View style={styles.articleList}>
        {articles.map((article, index) => (
          <TouchableOpacity key={index} style={styles.articleCard} activeOpacity={0.7}>
            {article.layout === 'text-left' ? (
              <>
                <View style={styles.articleTextBlock}>
                  <Text style={styles.articleTitle} numberOfLines={2}>
                    {article.title}
                  </Text>
                  <View style={styles.dateRow}>
                    <MaterialCommunityIcons name="clock-outline" size={14} color={Colors.textTertiary} />
                    <Text style={styles.dateText}>{article.date}</Text>
                  </View>
                </View>
                <View style={[styles.articleThumb, { backgroundColor: article.iconBg }]}>
                  <MaterialCommunityIcons name={article.iconName} size={36} color={article.iconColor} />
                </View>
              </>
            ) : (
              <>
                <View style={[styles.articleThumbLeft, { backgroundColor: article.iconBg }]}>
                  <MaterialCommunityIcons name={article.iconName} size={36} color={article.iconColor} />
                </View>
                <View style={styles.articleTextBlock}>
                  <Text style={styles.articleTitle} numberOfLines={3}>
                    {article.title}
                  </Text>
                  <View style={styles.dateRow}>
                    <MaterialCommunityIcons name="clock-outline" size={14} color={Colors.textTertiary} />
                    <Text style={styles.dateText}>{article.date}</Text>
                  </View>
                </View>
              </>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* View more */}
      <TouchableOpacity style={styles.viewMore}>
        <Text style={styles.viewMoreText}>查看更多</Text>
        <MaterialCommunityIcons name="chevron-right" size={16} color={Colors.textTertiary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 20,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  tabRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
  },
  tabItem: {
    alignItems: 'center',
    paddingBottom: 6,
  },
  tabText: {
    fontSize: 15,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    width: 20,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.primary,
  },
  articleList: {
    gap: 12,
  },
  articleCard: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 14,
    gap: 12,
    alignItems: 'center',
  },
  articleTextBlock: {
    flex: 1,
    justifyContent: 'space-between',
  },
  articleTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    lineHeight: 22,
    marginBottom: 8,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  articleThumb: {
    width: 100,
    height: 75,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  articleThumbLeft: {
    width: 100,
    height: 75,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewMore: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 4,
  },
  viewMoreText: {
    fontSize: 14,
    color: Colors.textTertiary,
  },
});
