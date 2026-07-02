import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

type HealthStatus = 'normal' | 'caution' | 'danger';

type MetricKey = 'activity' | 'sleep' | 'meals';

type SummaryMetric = {
  key: MetricKey;
  label: string;
  value: string;
  averageLabel: string;
  changeRate: number;
  tone: 'good' | 'watch' | 'warm';
};

const mockHealthData = {
  petName: '초코',
  activity: [3100, 2950, 3200, 3050, 3150, 3000, 1600],
  sleep: [11, 10.5, 11.2, 10.8, 11, 10.7, 15],
  meals: [3, 3, 3, 3, 3, 3, 1],
};

const metricLabels: Record<MetricKey, string> = {
  activity: '오늘 활동량',
  sleep: '수면시간',
  meals: '식사횟수',
};

const statusConfig: Record<HealthStatus, { label: string; backgroundColor: string; color: string }> =
  {
    normal: {
      label: '정상',
      backgroundColor: '#DCF8DC',
      color: '#25733E',
    },
    caution: {
      label: '주의',
      backgroundColor: '#FFF0C7',
      color: '#96631A',
    },
    danger: {
      label: '위험',
      backgroundColor: '#FFE0DC',
      color: '#B9392B',
    },
  };

const metricTone = {
  good: '#E5F6E8',
  watch: '#FFF1D8',
  warm: '#FFEADF',
};

function average(values: number[]) {
  return values.reduce((total, value) => total + value, 0) / values.length;
}

function getTodayAndAverage(values: number[]) {
  return {
    today: values[values.length - 1],
    usualAverage: average(values.slice(0, -1)),
  };
}

function getChangeRate(today: number, usualAverage: number) {
  return Math.round(((today - usualAverage) / usualAverage) * 100);
}

function formatChangeRate(changeRate: number) {
  if (changeRate > 0) {
    return `+${changeRate}%`;
  }

  return `${changeRate}%`;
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

function analyzeHealthData() {
  const activity = getTodayAndAverage(mockHealthData.activity);
  const sleep = getTodayAndAverage(mockHealthData.sleep);
  const meals = getTodayAndAverage(mockHealthData.meals);

  const activityChangeRate = getChangeRate(activity.today, activity.usualAverage);
  const sleepChangeRate = getChangeRate(sleep.today, sleep.usualAverage);
  const mealsChangeRate = getChangeRate(meals.today, meals.usualAverage);

  const reasons = [
    {
      key: 'activity' as const,
      triggered: activity.today <= activity.usualAverage * 0.6,
      text: `활동량이 평소 평균보다 ${Math.abs(activityChangeRate)}% 낮아요.`,
    },
    {
      key: 'sleep' as const,
      triggered: sleep.today >= sleep.usualAverage * 1.25,
      text: `수면시간이 평소 평균보다 ${sleepChangeRate}% 높아요.`,
    },
    {
      key: 'meals' as const,
      triggered: meals.today <= meals.usualAverage * 0.7,
      text: `식사횟수가 평소 평균보다 ${Math.abs(mealsChangeRate)}% 낮아요.`,
    },
  ].filter((reason) => reason.triggered);

  const status: HealthStatus =
    reasons.length >= 2 ? 'danger' : reasons.length === 1 ? 'caution' : 'normal';

  const metrics: SummaryMetric[] = [
    {
      key: 'activity',
      label: metricLabels.activity,
      value: formatActivity(activity.today),
      averageLabel: `평소 평균 ${formatActivity(activity.usualAverage)}`,
      changeRate: activityChangeRate,
      tone: reasons.some((reason) => reason.key === 'activity') ? 'watch' : 'good',
    },
    {
      key: 'sleep',
      label: metricLabels.sleep,
      value: formatSleep(sleep.today),
      averageLabel: `평소 평균 ${formatSleep(sleep.usualAverage)}`,
      changeRate: sleepChangeRate,
      tone: reasons.some((reason) => reason.key === 'sleep') ? 'watch' : 'warm',
    },
    {
      key: 'meals',
      label: metricLabels.meals,
      value: formatMeals(meals.today),
      averageLabel: `평소 평균 ${formatMeals(meals.usualAverage)}`,
      changeRate: mealsChangeRate,
      tone: reasons.some((reason) => reason.key === 'meals') ? 'watch' : 'good',
    },
  ];

  const aiSummary =
    status === 'normal'
      ? '오늘은 평소 패턴과 크게 다르지 않아요. 편안한 컨디션으로 보입니다.'
      : `${mockHealthData.petName}의 오늘 패턴이 평소와 달라 컨디션 확인이 필요해 보여요. 잠시 상태를 살펴보고 물, 식사, 휴식 환경을 확인해 주세요.`;

  return {
    petName: mockHealthData.petName,
    status,
    aiSummary,
    metrics,
    reasons:
      reasons.length > 0
        ? reasons.map((reason) => reason.text)
        : ['오늘 기록은 평소 평균 범위 안에 있어요.'],
  };
}

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const dashboard = analyzeHealthData();
  const status = statusConfig[dashboard.status];
  const contentWidth = Math.min(Math.max(width - 40, 280), 760);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { width: contentWidth }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>AI PET HEALTH</Text>
          <Text style={styles.title}>{dashboard.petName} 건강 요약</Text>
          <Text style={styles.subtitle}>오늘의 컨디션을 한눈에 확인하세요.</Text>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: status.backgroundColor }]}>
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </View>
      </View>

      <View style={styles.aiCard}>
        <Text style={styles.aiLabel}>AI 요약</Text>
        <Text style={styles.aiSummary}>{dashboard.aiSummary}</Text>
      </View>

      <View style={styles.metricsGrid}>
        {dashboard.metrics.map((metric) => (
          <View key={metric.key} style={styles.metricCard}>
            <View style={[styles.metricIcon, { backgroundColor: metricTone[metric.tone] }]}>
              <Text style={styles.metricIconText}>{metric.label.slice(0, 1)}</Text>
            </View>
            <Text style={styles.metricLabel}>{metric.label}</Text>
            <Text style={styles.metricValue}>{metric.value}</Text>
            <Text style={styles.metricAverage}>{metric.averageLabel}</Text>
            <View style={styles.changeRow}>
              <Text
                style={[
                  styles.changeRate,
                  metric.changeRate < 0 && styles.changeRateDown,
                  metric.changeRate === 0 && styles.changeRateFlat,
                ]}>
                {formatChangeRate(metric.changeRate)}
              </Text>
              <Text style={styles.changeLabel}>평소 평균 대비</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.reasonCard}>
        <Text style={styles.reasonTitle}>판단 근거</Text>
        {dashboard.reasons.map((reason) => (
          <View key={reason} style={styles.reasonRow}>
            <View style={[styles.reasonDot, { backgroundColor: status.color }]} />
            <Text style={styles.reasonText}>{reason}</Text>
          </View>
        ))}
      </View>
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
    gap: 18,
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
    marginTop: 8,
  },
  subtitle: {
    color: '#6D5B50',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
    marginTop: 6,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  statusText: {
    fontSize: 15,
    fontWeight: '900',
  },
  aiCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 10,
  },
  aiLabel: {
    color: '#C87445',
    fontSize: 13,
    fontWeight: '900',
  },
  aiSummary: {
    color: '#40312A',
    fontSize: 17,
    lineHeight: 26,
    fontWeight: '700',
  },
  metricsGrid: {
    gap: 14,
  },
  metricCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 8,
  },
  metricIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricIconText: {
    color: '#9B5A35',
    fontSize: 16,
    fontWeight: '900',
  },
  metricLabel: {
    color: '#80685B',
    fontSize: 14,
    fontWeight: '800',
  },
  metricValue: {
    color: '#33241C',
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '900',
  },
  metricAverage: {
    color: '#8A7A70',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  changeRate: {
    color: '#25733E',
    fontSize: 15,
    fontWeight: '900',
  },
  changeRateDown: {
    color: '#B16A20',
  },
  changeRateFlat: {
    color: '#6D5B50',
  },
  changeLabel: {
    color: '#8A7A70',
    fontSize: 13,
    fontWeight: '700',
  },
  reasonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 12,
  },
  reasonTitle: {
    color: '#33241C',
    fontSize: 18,
    fontWeight: '900',
  },
  reasonRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  reasonDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 7,
  },
  reasonText: {
    flex: 1,
    color: '#75675F',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
  },
});
