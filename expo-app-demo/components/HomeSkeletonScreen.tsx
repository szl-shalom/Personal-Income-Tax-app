import { View, StyleSheet, useWindowDimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SkeletonBlock from './SkeletonBlock';
import { Colors } from '@/constants/colors';
import { Spacing } from '@/constants/layout';

export default function HomeSkeletonScreen() {
  const { width } = useWindowDimensions();
  const contentWidth = width - Spacing.lg * 2;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        {/* Search bar skeleton */}
        <SkeletonBlock width={contentWidth} height={40} borderRadius={20} style={styles.searchBar} />

        {/* Large card skeleton */}
        <View style={styles.cardSkeleton}>
          <SkeletonBlock width={contentWidth} height={180} borderRadius={12} />
          <View style={styles.cardInner}>
            <SkeletonBlock width={contentWidth * 0.7} height={16} borderRadius={4} style={{ marginBottom: 10 }} />
            <SkeletonBlock width={contentWidth * 0.5} height={16} borderRadius={4} style={{ marginBottom: 14 }} />
            <SkeletonBlock width={contentWidth * 0.6} height={36} borderRadius={18} />
          </View>
        </View>

        {/* Section title skeleton */}
        <SkeletonBlock width={120} height={22} borderRadius={4} style={styles.sectionTitle} />

        {/* Service card skeleton with loading overlay */}
        <View style={styles.serviceCardWrapper}>
          <SkeletonBlock width={contentWidth} height={180} borderRadius={12} />
          {/* Loading overlay */}
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color={Colors.primary} />
          </View>
        </View>

        {/* Horizontal cards skeleton */}
        <View style={styles.horizontalCards}>
          {[0, 1, 2].map((i) => (
            <SkeletonBlock
              key={i}
              width={160}
              height={160}
              borderRadius={12}
              style={{ marginRight: 12 }}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBg,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  searchBar: {
    alignSelf: 'center',
    marginBottom: Spacing.lg,
  },
  cardSkeleton: {
    marginBottom: Spacing.xl,
    position: 'relative',
  },
  cardInner: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  serviceCardWrapper: {
    position: 'relative',
    marginBottom: Spacing.xl,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.5)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  horizontalCards: {
    flexDirection: 'row',
  },
});
