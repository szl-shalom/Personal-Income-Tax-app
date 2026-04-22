import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppState } from '@/app/_layout';
import { Colors } from '@/constants/colors';
import HomeSkeletonScreen from '@/components/HomeSkeletonScreen';
import SearchBar from '@/components/SearchBar';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import AnnualTaxCard from '@/components/AnnualTaxCard';
import SpecialDeductionCard from '@/components/SpecialDeductionCard';
import ServiceCards from '@/components/ServiceCards';
import BannerCarousel from '@/components/BannerCarousel';
import NewsSection from '@/components/NewsSection';

export default function HomeScreen() {
  const { appState } = useAppState();

  if (appState === 'skeleton' || appState === 'splash') {
    return <HomeSkeletonScreen />;
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <SearchBar />
        <AnnouncementBanner />
        <AnnualTaxCard />
        <SpecialDeductionCard />
        <ServiceCards />
        <BannerCarousel />
        <NewsSection />
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBg,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  bottomSpacer: {
    height: 20,
  },
});
