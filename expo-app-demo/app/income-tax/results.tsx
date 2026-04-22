import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors } from '@/constants/colors';

// 模拟数据 - 按照图片中的数据
const MOCK_DATA = [
  {
    id: '1',
    month: '2022-12',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 19664.88,
    tax: 2684.37,
  },
  {
    id: '2',
    month: '2022-11',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 27101.77,
    tax: 4171.76,
  },
  {
    id: '3',
    month: '2022-10',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 30483.50,
    tax: 4848.10,
  },
  {
    id: '4',
    month: '2022-09',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 29033.27,
    tax: 4558.05,
  },
  {
    id: '5',
    month: '2022-08',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 24793.27,
    tax: 2738.10,
  },
  {
    id: '6',
    month: '2022-07',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 20715.97,
    tax: 1447.29,
  },
  {
    id: '7',
    month: '2022-06',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 35690.86,
    tax: 2944.79,
  },
  {
    id: '8',
    month: '2022-03',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 22330.89,
    tax: 1276.85,
  },
  {
    id: '9',
    month: '2022-02',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 26280.63,
    tax: 601.13,
  },
  {
    id: '10',
    month: '2022-01',
    type: '工资薪金',
    subType: '正常工资薪金',
    payer: '北京八维研修学院',
    income: 17463.41,
    tax: 336.61,
  },
];

// 计算合计
const TOTAL_INCOME = MOCK_DATA.reduce((sum, item) => sum + item.income, 0);
const TOTAL_TAX = MOCK_DATA.reduce((sum, item) => sum + item.tax, 0);

interface IncomeItemProps {
  item: typeof MOCK_DATA[0];
}

function IncomeItem({ item }: IncomeItemProps) {
  return (
    <View style={styles.incomeItem}>
      <View style={styles.incomeHeader}>
        <Text style={styles.incomeType}>{item.type}</Text>
        <Text style={styles.incomeMonth}>{item.month}</Text>
      </View>
      
      <View style={styles.incomeDetailRow}>
        <Text style={styles.incomeDetailLabel}>所得项目小类：</Text>
        <Text style={styles.incomeDetailValue}>{item.subType}</Text>
      </View>
      
      <View style={styles.payerRow}>
        <View style={styles.payerInfo}>
          <Text style={styles.incomeDetailLabel}>扣缴义务人：</Text>
          <Text style={styles.incomeDetailValue}>{item.payer}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={Colors.textTertiary} />
      </View>
      
      <View style={styles.incomeDetailRow}>
        <Text style={styles.incomeDetailLabel}>收入：</Text>
        <Text style={styles.amountText}>{item.income.toFixed(2)}元</Text>
      </View>
      
      <View style={styles.incomeDetailRow}>
        <Text style={styles.incomeDetailLabel}>已申报税额：</Text>
        <Text style={styles.amountText}>{item.tax.toFixed(2)}元</Text>
      </View>
    </View>
  );
}

export default function IncomeTaxResultsScreen() {
  const router = useRouter();
  const { year } = useLocalSearchParams<{ year: string }>();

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
        <TouchableOpacity style={styles.appealButton}>
          <Text style={styles.appealText}>批量申诉</Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 汇总信息 */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryLabelContainer}>
              <Text style={styles.summaryLabel}>收入合计</Text>
              <View style={styles.helpIcon}>
                <Text style={styles.helpIconText}>?</Text>
              </View>
              <Text style={styles.summaryLabel}>：</Text>
            </View>
            <Text style={styles.summaryValue}>{TOTAL_INCOME.toFixed(2)}元</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>已申报税额合计：</Text>
            <Text style={styles.summaryValue}>{TOTAL_TAX.toFixed(2)}元</Text>
          </View>
        </View>

        {/* 收入列表 */}
        <View style={styles.listContainer}>
          {MOCK_DATA.map((item) => (
            <IncomeItem key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>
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
    width: 70,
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
  appealButton: {
    width: 70,
    alignItems: 'flex-end',
  },
  appealText: {
    fontSize: 15,
    color: Colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  summaryContainer: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  summaryLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  helpIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  helpIconText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  listContainer: {
    backgroundColor: Colors.white,
  },
  incomeItem: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  incomeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  incomeType: {
    fontSize: 17,
    fontWeight: '600',
    color: '#666666',
  },
  incomeMonth: {
    fontSize: 17,
    color: '#666666',
  },
  incomeDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  payerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  payerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  incomeDetailLabel: {
    fontSize: 15,
    color: Colors.textTertiary,
  },
  incomeDetailValue: {
    fontSize: 15,
    color: Colors.textTertiary,
  },
  amountText: {
    fontSize: 15,
    color: Colors.textTertiary,
  },
});
