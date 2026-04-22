import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/colors';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const INCOME_TYPES = [
  { id: 'salary', label: '工资薪金', defaultChecked: true },
  { id: 'labor', label: '劳务报酬', defaultChecked: true },
  { id: 'manuscript', label: '稿酬', defaultChecked: true },
  { id: 'royalty', label: '特许权使用费', defaultChecked: true },
];

const YEARS = [2025, 2024, 2023, 2022, 2021, 2020];

export default function IncomeTaxQueryScreen() {
  const router = useRouter();
  const [selectedYear, setSelectedYear] = useState(2022);
  const [selectedTypes, setSelectedTypes] = useState<string[]>(
    INCOME_TYPES.filter(t => t.defaultChecked).map(t => t.id)
  );
  const [showOtherTypes, setShowOtherTypes] = useState(false);
  const [showYearPicker, setShowYearPicker] = useState(false);
  const [slideAnim] = useState(new Animated.Value(SCREEN_HEIGHT));

  const toggleType = (typeId: string) => {
    setSelectedTypes(prev =>
      prev.includes(typeId)
        ? prev.filter(id => id !== typeId)
        : [...prev, typeId]
    );
  };

  const handleQuery = () => {
    router.push({
      pathname: '/income-tax/results',
      params: { year: selectedYear.toString() }
    });
  };

  const openYearPicker = () => {
    setShowYearPicker(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeYearPicker = () => {
    Animated.timing(slideAnim, {
      toValue: SCREEN_HEIGHT,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setShowYearPicker(false);
    });
  };

  const selectYear = (year: number) => {
    setSelectedYear(year);
    closeYearPicker();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.primary} />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>收入纳税明细</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* 请选择纳税年度 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.blueBar} />
            <Text style={styles.sectionTitle}>请选择纳税年度</Text>
          </View>
          
          <TouchableOpacity 
            style={styles.yearSelector}
            activeOpacity={0.7}
            onPress={openYearPicker}
          >
            <Text style={styles.yearLabel}>年度</Text>
            <View style={styles.yearValueContainer}>
              <Text style={styles.yearValue}>{selectedYear}</Text>
              <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
            </View>
          </TouchableOpacity>
        </View>

        {/* 请选择所得类型 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.blueBar} />
            <Text style={styles.sectionTitle}>请选择所得类型</Text>
          </View>
          
          <View style={styles.typesContainer}>
            {INCOME_TYPES.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={styles.typeItem}
                activeOpacity={0.7}
                onPress={() => toggleType(type.id)}
              >
                <View style={[
                  styles.checkbox,
                  selectedTypes.includes(type.id) && styles.checkboxChecked
                ]}>
                  {selectedTypes.includes(type.id) && (
                    <Ionicons name="checkmark" size={16} color={Colors.white} />
                  )}
                </View>
                <Text style={styles.typeLabel}>{type.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* 其他类型展开按钮 */}
          <TouchableOpacity 
            style={styles.otherTypesButton}
            activeOpacity={0.7}
            onPress={() => setShowOtherTypes(!showOtherTypes)}
          >
            <Text style={styles.otherTypesText}>其他类型</Text>
            <Ionicons 
              name={showOtherTypes ? "chevron-up" : "chevron-down"} 
              size={20} 
              color={Colors.primary} 
            />
          </TouchableOpacity>
        </View>

        {/* 查询按钮 */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.queryButton}
            activeOpacity={0.8}
            onPress={handleQuery}
          >
            <Text style={styles.queryButtonText}>查询</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* 年份选择器弹窗 */}
      <Modal
        visible={showYearPicker}
        transparent={true}
        animationType="none"
        onRequestClose={closeYearPicker}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity 
            style={styles.overlayTouchable}
            activeOpacity={1}
            onPress={closeYearPicker}
          />
          <Animated.View 
            style={[
              styles.yearPickerContainer,
              { transform: [{ translateY: slideAnim }] }
            ]}
          >
            <View style={styles.yearPickerHeader}>
              <Text style={styles.yearPickerTitle}>请选择纳税年度</Text>
              <TouchableOpacity onPress={closeYearPicker}>
                <Ionicons name="close" size={24} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.yearList} showsVerticalScrollIndicator={false}>
              {YEARS.map((year) => (
                <TouchableOpacity
                  key={year}
                  style={[
                    styles.yearOption,
                    selectedYear === year && styles.yearOptionSelected
                  ]}
                  activeOpacity={0.7}
                  onPress={() => selectYear(year)}
                >
                  <Text style={[
                    styles.yearOptionText,
                    selectedYear === year && styles.yearOptionTextSelected
                  ]}>
                    {year}年
                  </Text>
                  {selectedYear === year && (
                    <Ionicons name="checkmark" size={20} color={Colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.pageBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 60,
  },
  backText: {
    fontSize: 16,
    color: Colors.primary,
    marginLeft: -4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  headerRight: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: 12,
    backgroundColor: Colors.white,
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  blueBar: {
    width: 4,
    height: 18,
    backgroundColor: Colors.primary,
    borderRadius: 2,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  yearSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  yearLabel: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  yearValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  yearValue: {
    fontSize: 16,
    color: Colors.textPrimary,
    marginRight: 4,
  },
  typesContainer: {
    paddingHorizontal: 16,
  },
  typeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  typeLabel: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  otherTypesButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  otherTypesText: {
    fontSize: 15,
    color: Colors.primary,
    marginRight: 4,
  },
  buttonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  queryButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  queryButtonText: {
    fontSize: 17,
    fontWeight: '500',
    color: Colors.white,
  },
  // 年份选择器样式
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  overlayTouchable: {
    flex: 1,
  },
  yearPickerContainer: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: SCREEN_HEIGHT * 0.5,
  },
  yearPickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  yearPickerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  yearList: {
    paddingVertical: 8,
  },
  yearOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  yearOptionSelected: {
    backgroundColor: Colors.primaryLight,
  },
  yearOptionText: {
    fontSize: 16,
    color: Colors.textPrimary,
  },
  yearOptionTextSelected: {
    color: Colors.primary,
    fontWeight: '500',
  },
});
