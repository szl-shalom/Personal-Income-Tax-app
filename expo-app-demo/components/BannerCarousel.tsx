import { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, useWindowDimensions, NativeSyntheticEvent, NativeScrollEvent, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';

const BANNERS = [
  {
    title: '经营所得申报功能介绍',
    subtitle: '业务详情 快速了解',
    gradient: ['#2B7BF5', '#1B5FD9'] as const,
  },
  {
    title: '个税年度汇算指南',
    subtitle: '轻松完成年度汇算',
    gradient: ['#0D9488', '#047857'] as const,
  },
];

export default function BannerCarousel() {
  const { width } = useWindowDimensions();
  const bannerWidth = width - 32;
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const idx = Math.round(offsetX / bannerWidth);
    setActiveIndex(idx);
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={bannerWidth + 0}
        contentContainerStyle={{ gap: 0 }}
      >
        {BANNERS.map((banner, index) => (
          <TouchableOpacity key={index} activeOpacity={0.9}>
            <LinearGradient
              colors={[...banner.gradient]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.banner, { width: bannerWidth }]}
            >
              <View style={styles.bannerContent}>
                <Text style={styles.bannerTitle}>{banner.title}</Text>
                <View style={styles.subtitlePill}>
                  <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
                </View>
              </View>
              <View style={styles.bannerIcon}>
                <MaterialCommunityIcons name="clipboard-text-clock-outline" size={60} color="rgba(255,255,255,0.2)" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Dots */}
      <View style={styles.dots}>
        {BANNERS.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              index === activeIndex ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  banner: {
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 110,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 10,
  },
  subtitlePill: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  bannerSubtitle: {
    fontSize: 13,
    color: Colors.white,
  },
  bannerIcon: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    height: 4,
    borderRadius: 2,
  },
  dotActive: {
    width: 16,
    backgroundColor: Colors.primary,
  },
  dotInactive: {
    width: 6,
    backgroundColor: '#D9D9D9',
  },
});
