import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Animated,
  PanResponder,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Spacing, FontSize } from '@/constants/layout';
import { useAuthStore } from '@/store/authStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Layout constants for the slider
const SLIDER_PADDING = 20;
const SLIDER_HEIGHT = 50;
const THUMB_WIDTH = 50;
const TRACK_WIDTH = SCREEN_WIDTH - SLIDER_PADDING * 2;
const MAX_DRAG = TRACK_WIDTH - THUMB_WIDTH - 4; // 4px total border spacing

// Backend API base URL - adjust according to your environment
const API_BASE_URL = 'http://localhost:3000';

export default function LoginScreen() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [verified, setVerified] = useState(false);
  const [loading, setLoading] = useState(false);

  const pan = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const panValue = useRef(0);

  pan.addListener((value) => {
    panValue.current = value.x;
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !verified,
      onMoveShouldSetPanResponder: () => !verified,
      onPanResponderGrant: () => {
        pan.setOffset({ x: panValue.current, y: 0 });
        pan.setValue({ x: 0, y: 0 });
      },
      onPanResponderMove: (_, gestureState) => {
        const newX = Math.max(0, Math.min(gestureState.dx + panValue.current, MAX_DRAG));
        pan.setValue({ x: newX, y: 0 });
      },
      onPanResponderRelease: () => {
        pan.flattenOffset();
        const currentX = panValue.current;
        if (currentX >= MAX_DRAG * 0.85) {
          Animated.spring(pan, {
            toValue: { x: MAX_DRAG, y: 0 },
            useNativeDriver: false,
            friction: 5,
          }).start(() => {
            setVerified(true);
          });
        } else {
          Animated.spring(pan, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: false,
            friction: 5,
          }).start();
        }
      },
    })
  ).current;

  const detectAccountType = (value: string): 'phone' | 'id_card' => {
    // Simple detection: if it looks like an ID card (15 or 18 digits with optional X), treat as id_card
    const idCardPattern = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
    if (idCardPattern.test(value)) {
      return 'id_card';
    }
    return 'phone';
  };

  const handleLogin = async () => {
    if (!account.trim() || !password.trim()) {
      Alert.alert('提示', '请输入账号和密码');
      return;
    }
    if (!verified) {
      Alert.alert('提示', '请先完成滑动验证');
      return;
    }

    setLoading(true);
    try {
      const accountType = detectAccountType(account.trim());
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          account: account.trim(),
          accountType,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || data.error || '登录失败');
      }

      const { accessToken, refreshToken, user } = data;
      setAuth({ user, accessToken, refreshToken });
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert('登录失败', error.message || '网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>个人所得税</Text>
        <View style={styles.headerRight} />
      </View>

      {/* Avatar */}
      <View style={styles.avatarContainer}>
        <View style={styles.avatarCircle}>
          <Ionicons name="person" size={64} color={Colors.primary} />
        </View>
      </View>

      {/* Form */}
      <View style={styles.form}>
        {/* Account */}
        <View style={styles.inputRow}>
          <Text style={styles.inputLabel}>账号</Text>
          <TextInput
            style={styles.input}
            placeholder="手机号码/证件号码"
            placeholderTextColor={Colors.textTertiary}
            value={account}
            onChangeText={setAccount}
            keyboardType="default"
            autoCapitalize="none"
            editable={!loading}
          />
          <TouchableOpacity style={styles.helpButton}>
            <Ionicons name="help-circle-outline" size={22} color={Colors.primary} />
          </TouchableOpacity>
        </View>
        <View style={styles.divider} />

        {/* Password */}
        <View style={styles.inputRow}>
          <Text style={styles.inputLabel}>密码</Text>
          <TextInput
            style={styles.input}
            placeholder="请输入密码"
            placeholderTextColor={Colors.textTertiary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            editable={!loading}
          />
        </View>
        <View style={styles.divider} />

        {/* Slider Captcha */}
        <View style={styles.sliderWrapper}>
          {verified ? (
            <View style={styles.sliderTrackSuccess}>
              <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
              <Text style={styles.sliderSuccessText}>验证通过!</Text>
            </View>
          ) : (
            <View style={styles.sliderTrack}>
              <Text style={styles.sliderText}>请按住滑块，拖动到最右边</Text>
              <Animated.View
                style={[
                  styles.sliderThumb,
                  {
                    transform: [{ translateX: pan.x }],
                  },
                ]}
                {...panResponder.panHandlers}
              >
                <View style={styles.thumbIconRow}>
                  <Ionicons name="chevron-forward" size={14} color={Colors.textSecondary} />
                  <Ionicons name="chevron-forward" size={14} color={Colors.textSecondary} style={{ marginLeft: -8 }} />
                </View>
              </Animated.View>
            </View>
          )}
        </View>

        {/* Helper Links */}
        <View style={styles.linksRow}>
          <TouchableOpacity disabled={loading}>
            <Text style={styles.linkText}>扫脸登录</Text>
          </TouchableOpacity>
          <Text style={styles.linkDivider}>|</Text>
          <TouchableOpacity disabled={loading}>
            <Text style={styles.linkText}>找回密码</Text>
          </TouchableOpacity>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[styles.loginButton, verified && styles.loginButtonActive]}
          onPress={handleLogin}
          activeOpacity={0.8}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={Colors.white} />
          ) : (
            <Text style={styles.loginButtonText}>登录</Text>
          )}
        </TouchableOpacity>

        {/* Register Button */}
        <TouchableOpacity style={styles.registerButton} activeOpacity={0.8} disabled={loading}>
          <Text style={styles.registerButtonText}>注册</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 70,
  },
  backText: {
    fontSize: FontSize.lg,
    color: Colors.primary,
    marginLeft: -4,
  },
  headerTitle: {
    fontSize: FontSize.lg,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  headerRight: {
    width: 70,
  },
  avatarContainer: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 60,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F4FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
    paddingHorizontal: 20,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
  },
  inputLabel: {
    width: 50,
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
    fontWeight: '400',
  },
  input: {
    flex: 1,
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
    paddingVertical: 0,
  },
  helpButton: {
    padding: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginLeft: 50,
  },
  sliderWrapper: {
    marginTop: 24,
    marginBottom: 16,
    height: SLIDER_HEIGHT,
    borderRadius: 8,
    overflow: 'hidden',
  },
  sliderTrack: {
    flex: 1,
    backgroundColor: '#F2F3F5',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sliderText: {
    fontSize: FontSize.lg,
    color: Colors.textSecondary,
  },
  sliderThumb: {
    position: 'absolute',
    left: 2,
    top: 2,
    width: THUMB_WIDTH - 4,
    height: SLIDER_HEIGHT - 4,
    borderRadius: 6,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  thumbIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sliderTrackSuccess: {
    flex: 1,
    backgroundColor: '#52C41A',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  sliderSuccessText: {
    fontSize: FontSize.lg,
    color: Colors.white,
    fontWeight: '500',
  },
  linksRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginBottom: 24,
  },
  linkText: {
    fontSize: FontSize.lg,
    color: Colors.primary,
  },
  linkDivider: {
    fontSize: FontSize.lg,
    color: Colors.primary,
    marginHorizontal: 6,
  },
  loginButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: '#BAE0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  loginButtonActive: {
    backgroundColor: Colors.primary,
  },
  loginButtonText: {
    fontSize: FontSize.lg,
    color: Colors.white,
    fontWeight: '500',
  },
  registerButton: {
    height: 48,
    borderRadius: 8,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: FontSize.lg,
    color: Colors.primary,
    fontWeight: '500',
  },
});
