import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/colors';
import { Spacing, BorderRadius, FontSize } from '@/constants/layout';
import { Ionicons } from '@expo/vector-icons';

interface YearPickerProps {
  years?: number[];
  selectedYear?: number;
  onYearSelect?: (year: number) => void;
}

export default function YearPicker({
  years = [2020, 2021, 2022, 2023, 2024, 2025],
  selectedYear,
  onYearSelect,
}: YearPickerProps) {
  return (
    <View style={styles.container}>
      {years.map((year) => {
        const isSelected = selectedYear === year;

        return (
          <TouchableOpacity
            key={year}
            style={[styles.yearItem, isSelected && styles.yearItemSelected]}
            activeOpacity={0.7}
            onPress={() => onYearSelect?.(year)}
          >
            <View style={styles.yearContent}>
              <View style={styles.yearLeft}>
                <View style={[styles.radio, isSelected && styles.radioSelected]}>
                  {isSelected && <View style={styles.radioInner} />}
                </View>
                <Text style={[styles.yearText, isSelected && styles.yearTextSelected]}>
                  {year}年
                </Text>
              </View>
              {isSelected && (
                <Ionicons name="checkmark-circle" size={20} color={Colors.primary} />
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  yearItem: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  yearItemSelected: {
    backgroundColor: Colors.primaryLight,
  },
  yearContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  yearLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.textTertiary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  radioSelected: {
    borderColor: Colors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
  },
  yearText: {
    fontSize: FontSize.lg,
    color: Colors.textPrimary,
  },
  yearTextSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
});