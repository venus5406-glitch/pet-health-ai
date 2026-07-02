import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

type AlertStatus = '주의' | '위험' | '확인 완료';

type HealthAlert = {
  id: string;
  title: string;
  message: string;
  status: AlertStatus;
  date: string;
  time: string;
};

const initialAlerts: HealthAlert[] = [
  {
    id: 'activity-drop',
    title: '오늘 경고 알림',
    message: '오늘 초코의 활동량이 평소보다 43% 감소했습니다. 컨디션 확인이 필요해요.',
    status: '위험',
    date: '2026.07.02',
    time: '09:20',
  },
  {
    id: 'sleep-rise',
    title: '수면 증가 알림',
    message: '오늘 초코의 수면시간이 평소보다 38% 증가했습니다. 휴식 상태를 확인해 주세요.',
    status: '주의',
    date: '2026.07.02',
    time: '09:24',
  },
  {
    id: 'meal-drop',
    title: '식사 감소 알림',
    message: '오늘 초코의 식사횟수가 평소보다 67% 감소했습니다. 물과 식사 환경을 살펴봐 주세요.',
    status: '위험',
    date: '2026.07.02',
    time: '09:28',
  },
];

const aiExplanation =
  '최근 6일 평균과 비교했을 때 오늘 활동량이 크게 줄었고 수면 시간이 늘어났습니다. 이는 피로, 스트레스, 통증 등의 초기 신호일 수 있습니다. 식사와 물 섭취 상태를 확인하고 이상이 지속되면 병원 상담을 권장합니다.';

const statusStyle: Record<
  AlertStatus,
  { backgroundColor: string; color: string; borderColor: string }
> = {
  주의: {
    backgroundColor: '#FFF0C7',
    color: '#96631A',
    borderColor: '#F2C66D',
  },
  위험: {
    backgroundColor: '#FFE0DC',
    color: '#B9392B',
    borderColor: '#EF9A90',
  },
  '확인 완료': {
    backgroundColor: '#DCF8DC',
    color: '#25733E',
    borderColor: '#9AD8A4',
  },
};

export default function AlertsScreen() {
  const { width } = useWindowDimensions();
  const [alerts, setAlerts] = useState(initialAlerts);
  const [isExplanationOpen, setIsExplanationOpen] = useState(false);
  const contentWidth = Math.min(Math.max(width - 40, 280), 760);

  const handleConfirm = (alertId: string) => {
    setAlerts((currentAlerts) =>
      currentAlerts.map((alert) =>
        alert.id === alertId ? { ...alert, status: '확인 완료' } : alert,
      ),
    );
  };

  const pendingCount = alerts.filter((alert) => alert.status !== '확인 완료').length;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { width: contentWidth }]}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>AI HEALTH ALERTS</Text>
        <Text style={styles.title}>건강 알림 목록</Text>
        <Text style={styles.subtitle}>
          AI가 평소 패턴과 다른 신호를 발견하면 보호자가 바로 확인할 수 있게 정리합니다.
        </Text>
        <View style={styles.summaryRow}>
          <View style={styles.summaryPill}>
            <Text style={styles.summaryText}>오늘 알림 {alerts.length}개</Text>
          </View>
          <View style={[styles.summaryPill, pendingCount > 0 && styles.summaryPillAlert]}>
            <Text style={[styles.summaryText, pendingCount > 0 && styles.summaryTextAlert]}>
              확인 필요 {pendingCount}개
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.explanationSection}>
        <Pressable
          onPress={() => setIsExplanationOpen((current) => !current)}
          style={({ pressed }) => [styles.explanationButton, pressed && styles.pressed]}>
          <Text style={styles.explanationButtonText}>왜 경고가 떴나요?</Text>
          <Text style={styles.explanationButtonIcon}>{isExplanationOpen ? '접기' : '보기'}</Text>
        </Pressable>

        {isExplanationOpen && (
          <View style={styles.explanationCard}>
            <Text style={styles.explanationTitle}>AI 참고 설명</Text>
            <Text style={styles.explanationText}>{aiExplanation}</Text>
            <Text style={styles.explanationNotice}>
              이 설명은 건강 신호를 이해하기 위한 참고 정보이며, 의료 진단이 아닙니다.
            </Text>
          </View>
        )}
      </View>

      <View style={styles.alertList}>
        {alerts.map((alert) => {
          const colors = statusStyle[alert.status];
          const isConfirmed = alert.status === '확인 완료';

          return (
            <View
              key={alert.id}
              style={[
                styles.alertCard,
                { borderColor: colors.borderColor },
                isConfirmed && styles.confirmedCard,
              ]}>
              <View style={styles.cardHeader}>
                <View style={styles.titleGroup}>
                  <Text style={styles.alertTitle}>{alert.title}</Text>
                  <Text style={styles.alertDate}>
                    {alert.date} {alert.time}
                  </Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: colors.backgroundColor }]}>
                  <Text style={[styles.statusText, { color: colors.color }]}>{alert.status}</Text>
                </View>
              </View>

              <Text style={styles.alertMessage}>{alert.message}</Text>

              <Pressable
                disabled={isConfirmed}
                onPress={() => handleConfirm(alert.id)}
                style={({ pressed }) => [
                  styles.confirmButton,
                  isConfirmed && styles.confirmButtonDone,
                  pressed && !isConfirmed && styles.pressed,
                ]}>
                <Text style={[styles.confirmButtonText, isConfirmed && styles.confirmButtonTextDone]}>
                  {isConfirmed ? '확인 완료됨' : '보호자 확인'}
                </Text>
              </Pressable>
            </View>
          );
        })}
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
  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  summaryPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 8,
  },
  summaryPillAlert: {
    backgroundColor: '#FFE0DC',
  },
  summaryText: {
    color: '#80685B',
    fontSize: 13,
    fontWeight: '900',
  },
  summaryTextAlert: {
    color: '#B9392B',
  },
  explanationSection: {
    gap: 12,
  },
  explanationButton: {
    backgroundColor: '#33241C',
    borderRadius: 16,
    minHeight: 50,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  explanationButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },
  explanationButtonIcon: {
    color: '#FFE6CF',
    fontSize: 13,
    fontWeight: '900',
  },
  explanationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 10,
  },
  explanationTitle: {
    color: '#C87445',
    fontSize: 14,
    fontWeight: '900',
  },
  explanationText: {
    color: '#40312A',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
  },
  explanationNotice: {
    color: '#8A7A70',
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '700',
  },
  alertList: {
    gap: 14,
  },
  alertCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    gap: 14,
  },
  confirmedCard: {
    opacity: 0.82,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  titleGroup: {
    flex: 1,
    gap: 4,
  },
  alertTitle: {
    color: '#33241C',
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
  },
  alertDate: {
    color: '#A08F84',
    fontSize: 13,
    fontWeight: '700',
  },
  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '900',
  },
  alertMessage: {
    color: '#40312A',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '700',
  },
  confirmButton: {
    backgroundColor: '#33241C',
    borderRadius: 14,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  confirmButtonDone: {
    backgroundColor: '#E5F6E8',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '900',
  },
  confirmButtonTextDone: {
    color: '#25733E',
  },
  pressed: {
    opacity: 0.75,
  },
});
