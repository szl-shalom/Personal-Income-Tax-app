import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  runOnJS,
} from 'react-native-reanimated';
import { Colors } from '@/constants/colors';

const BACKGROUND_ICONS: { name: keyof typeof MaterialCommunityIcons.glyphMap; top: number; left: number; size: number }[] = [
  { name: 'calculator-variant-outline', top: 60, left: 30, size: 38 },
  { name: 'file-document-outline', top: 40, left: 180, size: 34 },
  { name: 'cash-multiple', top: 80, left: 310, size: 36 },
  { name: 'shield-check-outline', top: 140, left: 80, size: 32 },
  { name: 'receipt', top: 120, left: 250, size: 38 },
  { name: 'account-outline', top: 200, left: 20, size: 34 },
  { name: 'currency-cny', top: 180, left: 340, size: 36 },
  { name: 'percent-outline', top: 260, left: 160, size: 32 },
  { name: 'file-chart-outline', top: 300, left: 50, size: 38 },
  { name: 'clipboard-text-outline', top: 280, left: 300, size: 34 },
  { name: 'home-city-outline', top: 360, left: 120, size: 36 },
  { name: 'briefcase-outline', top: 380, left: 280, size: 32 },
  { name: 'book-open-outline', top: 440, left: 40, size: 34 },
  { name: 'card-account-details-outline', top: 420, left: 220, size: 38 },
  { name: 'qrcode', top: 500, left: 160, size: 32 },
  { name: 'printer-outline', top: 520, left: 320, size: 36 },
  { name: 'medal-outline', top: 560, left: 60, size: 34 },
];

interface SplashScreenProps {
  onDone: () => void;
}

export default function CustomSplashScreen({ onDone }: SplashScreenProps) {
  const opacity = useSharedValue(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      opacity.value = withTiming(0, { duration: 400 }, (finished) => {
        if (finished) {
          runOnJS(onDone)();
        }
      });
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {/* Background scattered icons */}
      <View style={styles.bgIcons}>
        {BACKGROUND_ICONS.map((icon, index) => (
          <MaterialCommunityIcons
            key={index}
            name={icon.name}
            size={icon.size}
            color={Colors.primary}
            style={[
              styles.bgIcon,
              { top: icon.top, left: icon.left },
            ]}
          />
        ))}
      </View>

      {/* Center content */}
      <View style={styles.centerContent}>
        {/* Shield with 税 */}
        <View style={styles.shieldContainer}>
          <View style={styles.shield}>
            <View style={styles.shieldTop} />
            <View style={styles.shieldBottom} />
          </View>
          <Text style={styles.shieldText}>税</Text>
        </View>

        <Text style={styles.titleCn}>个人所得税</Text>
        <Text style={styles.titleEn}>Individual Income Tax</Text>
      </View>

      {/* Bottom */}
      <View style={styles.bottom}>
        <View style={styles.bottomRow}>
          <Text style={styles.emblem}>🏛</Text>
          <Text style={styles.bottomText}>国家税务总局主办</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.white,
    zIndex: 999,
  },
  bgIcons: {
    ...StyleSheet.absoluteFillObject,
  },
  bgIcon: {
    position: 'absolute',
    opacity: 0.06,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shieldContainer: {
    width: 90,
    height: 108,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shield: {
    width: 90,
    height: 108,
    position: 'absolute',
  },
  shieldTop: {
    width: 90,
    height: 60,
    backgroundColor: Colors.primary,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  shieldBottom: {
    width: 0,
    height: 0,
    borderLeftWidth: 45,
    borderRightWidth: 45,
    borderTopWidth: 48,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.primary,
  },
  shieldText: {
    fontSize: 40,
    fontWeight: '700',
    color: Colors.white,
    marginTop: -8,
  },
  titleCn: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 20,
    letterSpacing: 4,
  },
  titleEn: {
    fontSize: 14,
    color: Colors.primary,
    marginTop: 6,
    letterSpacing: 1,
  },
  bottom: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  emblem: {
    fontSize: 14,
  },
  bottomText: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
});
