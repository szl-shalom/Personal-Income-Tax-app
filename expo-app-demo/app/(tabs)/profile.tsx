import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/colors';
import { FontSize, BorderRadius } from '@/constants/layout';
import { useAuthStore } from '@/store/authStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Mock stats data for logged-in user
const USER_STATS = {
  familyMembers: 4,
  employers: 2,
  bankCards: 2,
};

const MENU_ITEMS = [
  { icon: 'heart-outline', label: '切换关怀版' },
  { icon: 'shield-checkmark-outline', label: '安全中心' },
  { icon: 'bulb-outline', label: '帮助中心' },
  { icon: 'headset-outline', label: '我要咨询' },
  { icon: 'information-circle-outline', label: '关于&更新' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { isLoggedIn, user, clearAuth } = useAuthStore();
  const [idCardVisible, setIdCardVisible] = useState(false);

  const handleLoginPress = () => {
    router.push('/login');
  };

  const handleLogout = () => {
    Alert.alert('确认退出', '确定要退出登录吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '确定',
        style: 'destructive',
        onPress: () => {
          clearAuth();
        },
      },
    ]);
  };

  const maskIdCard = (idCard: string) => {
    if (!idCard || idCard.length < 8) return idCard;
    return `${idCard.slice(0, 1)}****************${idCard.slice(-1)}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Blue gradient header background */}
        <LinearGradient
          colors={['#2B7BF5', '#1B5FD9']}
          style={styles.headerBg}
        />

        {/* Avatar */}
        <View style={styles.avatarWrapper}>
          <View style={styles.avatarCircle}>
            {isLoggedIn ? (
              <Ionicons name="person" size={48} color={Colors.primary} />
            ) : (
              <Ionicons name="person" size={48} color="#BBBBBB" />
            )}
          </View>
        </View>

        {/* Info Card */}
        <View style={styles.card}>
          {isLoggedIn ? (
            <View style={styles.loggedInCard}>
              <View style={styles.nameRow}>
                <Text style={styles.userName}>{user?.real_name || user?.username || '用户'}</Text>
                <TouchableOpacity style={styles.infoButton}>
                  <Text style={styles.infoButtonText}>个人信息</Text>
                  <Ionicons name="chevron-forward" size={12} color="#B87333" />
                </TouchableOpacity>
              </View>
              <View style={styles.idRow}>
                <Text style={styles.idLabel}>
                  纳税人识别号 {idCardVisible ? user?.id_card : maskIdCard(user?.id_card || '')}
                </Text>
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setIdCardVisible((v) => !v)}
                >
                  <Ionicons
                    name={idCardVisible ? 'eye-outline' : 'eye-off-outline'}
                    size={18}
                    color={Colors.textSecondary}
                  />
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <View style={styles.unloggedCard}>
              <TouchableOpacity style={styles.loginEntryButton} onPress={handleLoginPress}>
                <Text style={styles.loginEntryText}>注册/登录</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.gridCard}>
          <View style={styles.gridRow}>
            <View style={styles.gridItem}>
              <View style={[styles.gridIcon, { backgroundColor: '#FFF0F0' }]}>
                <Ionicons name="home" size={28} color="#FF7A7A" />
              </View>
              <Text style={styles.gridLabel}>家庭成员</Text>
              {isLoggedIn && (
                <View style={styles.gridBadge}>
                  <Text style={styles.gridBadgeText}>{USER_STATS.familyMembers}人</Text>
                </View>
              )}
            </View>
            <View style={styles.gridItem}>
              <View style={[styles.gridIcon, { backgroundColor: '#FFF7E6' }]}>
                <Ionicons name="briefcase" size={28} color="#FFA940" />
              </View>
              <Text style={styles.gridLabel}>任职受雇</Text>
              {isLoggedIn && (
                <View style={styles.gridBadge}>
                  <Text style={styles.gridBadgeText}>{USER_STATS.employers}家</Text>
                </View>
              )}
            </View>
            <View style={styles.gridItem}>
              <View style={[styles.gridIcon, { backgroundColor: '#E6FFFB' }]}>
                <Ionicons name="card" size={28} color="#13C2C2" />
              </View>
              <Text style={styles.gridLabel}>银行卡</Text>
              {isLoggedIn && (
                <View style={styles.gridBadge}>
                  <Text style={styles.gridBadgeText}>{USER_STATS.bankCards}张</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Menu List */}
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => (
            <TouchableOpacity key={item.label} style={styles.menuItem}>
              <Ionicons name={item.icon as any} size={22} color={Colors.textPrimary} />
              <Text style={styles.menuText}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button (only when logged in) */}
        {isLoggedIn && (
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Text style={styles.logoutText}>退出登录</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  headerBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  avatarWrapper: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8EDF5',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  card: {
    marginHorizontal: 16,
    backgroundColor: '#FDF6EC',
    borderRadius: BorderRadius.lg,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  unloggedCard: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginEntryButton: {
    backgroundColor: '#FFE4C4',
    paddingHorizontal: 28,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
  },
  loginEntryText: {
    fontSize: FontSize.lg,
    color: '#B87333',
    fontWeight: '500',
  },
  loggedInCard: {
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  userName: {
    fontSize: FontSize.xxl,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  infoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFE4C4',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  infoButtonText: {
    fontSize: FontSize.sm,
    color: '#B87333',
    marginRight: 2,
  },
  idRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  idLabel: {
    fontSize: FontSize.base,
    color: Colors.textSecondary,
    flex: 1,
  },
  eyeButton: {
    padding: 4,
  },
  gridCard: {
    marginHorizontal: 16,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    paddingVertical: 20,
    paddingHorizontal: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  gridItem: {
    alignItems: 'center',
    width: SCREEN_WIDTH / 3 - 32,
  },
  gridIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  gridLabel: {
    fontSize: FontSize.base,
    color: Colors.textPrimary,
    fontWeight: '500',
    marginBottom: 6,
  },
  gridBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    minWidth: 40,
    alignItems: 'center',
  },
  gridBadgeText: {
    fontSize: FontSize.sm,
    color: Colors.white,
    fontWeight: '500',
  },
  menuCard: {
    marginHorizontal: 16,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#F0F0F0',
  },
  menuText: {
    flex: 1,
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
    marginLeft: 12,
  },
  logoutButton: {
    marginHorizontal: 16,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  logoutText: {
    fontSize: FontSize.lg,
    color: Colors.primary,
    fontWeight: '500',
  },
});
