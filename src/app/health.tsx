import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

type MetricKey = 'activity' | 'sleep' | 'meals';

type ChartMetric = {
  key: MetricKey;
  title: string;
  unit: string;
  values: number[];
  average: number;
  today: number;
  isTodayOutlier: boolean;
  color: string;
  softColor: string;
  formatValue: (value: number) => string;
};

const mockHealthData = {
  activity: [3100, 2950, 3200, 3050, 3150, 3000, 1600],
  sleep: [11, 10.5, 11.2, 10.8, 11, 10.7, 15],
  meals: [3, 3, 3, 3, 3, 3, 1],
};

const dayLabels = ['D-6', 'D-5', 'D-4', 'D-3', 'D-2', '어제', '오늘'];

function average(values: number[]) {
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function getTodayAndAverage(values: number[]) {
  return {
    today: values[values.length - 1],
    average: average(values.slice(0, -1)),
  };
}

function formatActivity(value: number) {
  return `${Math.round(value).toLocaleString()} 걸음`;
}

function formatSleep(value: number) {
  return `${Number(value.toFixed(1))}시간`;
}

function formatMeals(value: number) {
  return `${Math.round(value)}회`;
}

function buildChartMetrics(): ChartMetric[] {
  const activity = getTodayAndAverage(mockHealthData.activity);
  const sleep = getTodayAndAverage(mockHealthData.sleep);
  const meals = getTodayAndAverage(mockHealthData.meals);

  return [
    {
      key: 'activity',
      title: '최근 7일 활동량',
      unit: '걸음',
      values: mockHealthData.activity,
      average: activity.average,
      today: activity.today,
      isTodayOutlier: activity.today <= activity.average * 0.6,
      color: '#5C9F6B',
      softColor: '#DFF3E3',
      formatValue: formatActivity,
    },
    {
      key: 'sleep',
      title: '최근 7일 수면시간',
      unit: '시간',
      values: mockHealthData.sleep,
      average: sleep.average,
      today: sleep.today,
      isTodayOutlier: sleep.today >= sleep.average * 1.25,
      color: '#C87445',
      softColor: '#FFE6CF',
      formatValue: formatSleep,
    },
    {
      key: 'meals',
      title: '최근 7일 식사횟수',
      unit: '회',
      values: mockHealthData.meals,
      average: meals.average,
      today: meals.today,
      isTodayOutlier: meals.today <= meals.average * 0.7,
      color: '#7F79B8',
      softColor: '#E9E7FA',
      formatValue: formatMeals,
    },
  ];
}

function getChangeText(today: number, averageValue: number) {
  const changeRate = Math.round(((today - averageValue) / averageValue) * 100);
  return `${changeRate > 0 ? '+' : ''}${changeRate}%`;
}

function BarChart({ metric }: { metric: ChartMetric }) {
  const maxValue = Math.max(...metric.values, metric.average);

  return (
    <View style={styles.chartCard}>
      <View style={styles.chartHeader}>
        <View style={styles.chartTitleGroup}>
          <Text style={styles.chartTitle}>{metric.title}</Text>
          <Text style={styles.chartSubtitle}>평균 {metric.formatValue(metric.average)}</Text>
        </View>
        <View style={[styles.outlierBadge, metric.isTodayOutlier && styles.outlierBadgeActive]}>
          <Text style={[styles.outlierText, metric.isTodayOutlier && styles.outlierTextActive]}>
            {metric.isTodayOutlier ? '오늘 강조' : '평소 범위'}
          </Text>
        </View>
      </View>

      <View style={styles.chartArea}>
        {metric.values.map((value, index) => {
          const isToday = index === metric.values.length - 1;
          const barHeight = Math.max(18, (value / maxValue) * 150);
          const averageHeight = Math.max(18, (metric.average / maxValue) * 150);

          return (
            <View key={`${metric.key}-${dayLabels[index]}`} style={styles.barColumn}>
              <View style={styles.barTrack}>
                {index === 0 && (
                  <View style={[styles.averageLine, { bottom: averageHeight }]}>
                    <Text style={styles.averageLineText}>평균</Text>
                  </View>
                )}
                <View
                  style={[
                    styles.bar,
                    {
                      height: barHeight,
                      backgroundColor:
                        isToday && metric.isTodayOutlier ? '#D94A38' : metric.color,
                    },
                    !isToday && { backgroundColor: metric.softColor },
                    isToday && styles.todayBar,
                    isToday && metric.isTodayOutlier && styles.outlierBar,
                  ]}
                />
              </View>
              <Text style={[styles.barValue, isToday && styles.todayText]}>
                {metric.formatValue(value)}
              </Text>
              <Text style={[styles.dayLabel, isToday && styles.todayText]}>{dayLabels[index]}</Text>
            </View>
          );
        })}
      </View>

      <View style={styles.chartFooter}>
        <Text style={styles.footerText}>오늘 {metric.formatValue(metric.today)}</Text>
        <Text
          style={[
            styles.changeText,
            metric.today < metric.average && styles.changeTextDown,
            metric.isTodayOutlier && styles.changeTextOutlier,
          ]}>
          평균 대비 {getChangeText(metric.today, metric.average)}
        </Text>
      </View>
    </View>
  );
}

export default function HealthScreen() {
  const { width } = useWindowDimensions();
  const metrics = buildChartMetrics();
  const outlierCount = metrics.filter((metric) => metric.isTodayOutlier).length;
  const contentWidth = Math.min(Math.max(width - 40, 280), 760);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { width: contentWidth }]}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>7-DAY HEALTH ANALYSIS</Text>
        <Text style={styles.title}>최근 7일 건강 분석</Text>
        <Text style={styles.subtitle}>
          활동량, 수면시간, 식사횟수 흐름을 평소 평균과 비교해 보여줍니다.
        </Text>
        <View style={[styles.summaryBadge, outlierCount > 0 && styles.summaryBadgeAlert]}>
          <Text style={[styles.summaryBadgeText, outlierCount > 0 && styles.summaryBadgeTextAlert]}>
            {outlierCount > 0 ? `오늘 ${outlierCount}개 항목 확인 필요` : '오늘 평소 범위'}
          </Text>
        </View>
      </View>

      {metrics.map((metric) => (
        <BarChart key={metric.key} metric={metric} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFF8EF',
  },
  content: {
    alignSelf: 'center',
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 120,
    gap: 18,
  },
  header: {
    backgroundColor: '#FFE6CF',
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: '#F5CFAE',
    gap: 10,
  },
  eyebrow: {
    color: '#9B5A35',
    fontSize: 13,
    fontWeight: '800',
  },
  title: {
    color: '#33241C',
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900',
  },
  subtitle: {
    color: '#6D5B50',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
  },
  summaryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCF8DC',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginTop: 4,
  },
  summaryBadgeAlert: {
    backgroundColor: '#FFE0DC',
  },
  summaryBadgeText: {
    color: '#25733E',
    fontSize: 14,
    fontWeight: '900',
  },
  summaryBadgeTextAlert: {
    color: '#B9392B',
  },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 16,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  chartTitleGroup: {
    flex: 1,
    gap: 4,
  },
  chartTitle: {
    color: '#33241C',
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
  },
  chartSubtitle: {
    color: '#8A7A70',
    fontSize: 14,
    fontWeight: '700',
  },
  outlierBadge: {
    backgroundColor: '#EEF8EF',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  outlierBadgeActive: {
    backgroundColor: '#FFE0DC',
  },
  outlierText: {
    color: '#25733E',
    fontSize: 12,
    fontWeight: '900',
  },
  outlierTextActive: {
    color: '#B9392B',
  },
  chartArea: {
    height: 210,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 8,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  barTrack: {
    height: 160,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
    position: 'relative',
  },
  bar: {
    width: '70%',
    maxWidth: 34,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  todayBar: {
    borderWidth: 2,
    borderColor: '#33241C',
  },
  outlierBar: {
    borderColor: '#D94A38',
  },
  averageLine: {
    position: 'absolute',
    left: 0,
    width: 1000,
    height: 1,
    backgroundColor: '#D9C4B2',
  },
  averageLineText: {
    position: 'absolute',
    left: 0,
    bottom: 4,
    color: '#9B5A35',
    fontSize: 11,
    fontWeight: '900',
  },
  barValue: {
    color: '#75675F',
    fontSize: 10,
    fontWeight: '800',
    textAlign: 'center',
  },
  dayLabel: {
    color: '#A08F84',
    fontSize: 11,
    fontWeight: '800',
  },
  todayText: {
    color: '#33241C',
  },
  chartFooter: {
    backgroundColor: '#FFF8EF',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  footerText: {
    color: '#33241C',
    fontSize: 14,
    fontWeight: '900',
  },
  changeText: {
    color: '#25733E',
    fontSize: 14,
    fontWeight: '900',
  },
  changeTextDown: {
    color: '#B16A20',
  },
  changeTextOutlier: {
    color: '#B9392B',
  },
});
