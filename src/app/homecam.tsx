import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

const mockHomeCam = {
  activity: '1,600 걸음',
  movementCount: '42회',
  restTime: '15시간',
  confidence: '92%',
};

const analysisItems = [
  { label: '영상 프레임 분석', value: '활성' },
  { label: '움직임 패턴 추출', value: '진행 중' },
  { label: '활동량 변환', value: '동기화' },
];

const statCards = [
  { label: '오늘 감지된 활동량', value: mockHomeCam.activity },
  { label: '움직임 횟수', value: mockHomeCam.movementCount },
  { label: '휴식시간', value: mockHomeCam.restTime },
];

export default function HomeCamScreen() {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(Math.max(width - 40, 280), 760);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { width: contentWidth }]}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>AI HOME CAM MVP</Text>
        <Text style={styles.title}>펫 홈캠 데모</Text>
        <Text style={styles.subtitle}>
          실제 카메라 연결 없이 영상 분석 흐름을 보여주는 발표용 미리보기입니다.
        </Text>
      </View>

      <View style={styles.previewCard}>
        <View style={styles.cameraFrame}>
          <View style={styles.scanLine} />
          <View style={styles.cornerTopLeft} />
          <View style={styles.cornerTopRight} />
          <View style={styles.cornerBottomLeft} />
          <View style={styles.cornerBottomRight} />

          <View style={styles.detectionBox}>
            <Text style={styles.detectionLabel}>Pet Detected</Text>
          </View>

          <View style={styles.trackingDot} />
          <View style={styles.trackingTrail} />

          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>LIVE DEMO</Text>
          </View>
        </View>

        <Text style={styles.extractingText}>영상에서 활동량 데이터를 추출 중</Text>
      </View>

      <View style={styles.analysisCard}>
        <View style={styles.analysisHeader}>
          <View>
            <Text style={styles.cardKicker}>REAL-TIME AI</Text>
            <Text style={styles.cardTitle}>실시간 분석 상태</Text>
          </View>
          <View style={styles.confidenceBadge}>
            <Text style={styles.confidenceText}>{mockHomeCam.confidence}</Text>
          </View>
        </View>

        <View style={styles.analysisList}>
          {analysisItems.map((item) => (
            <View key={item.label} style={styles.analysisRow}>
              <View style={styles.statusDot} />
              <Text style={styles.analysisLabel}>{item.label}</Text>
              <Text style={styles.analysisValue}>{item.value}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.statsGrid}>
        {statCards.map((stat) => (
          <View key={stat.label} style={styles.statCard}>
            <Text style={styles.statLabel}>{stat.label}</Text>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statHint}>홈캠 분석 기반</Text>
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
    gap: 8,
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
  previewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 14,
  },
  cameraFrame: {
    aspectRatio: 16 / 10,
    backgroundColor: '#080A0E',
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#202834',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '44%',
    height: 2,
    backgroundColor: '#66F2B8',
    opacity: 0.35,
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 18,
    left: 18,
    width: 28,
    height: 28,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#66F2B8',
  },
  cornerTopRight: {
    position: 'absolute',
    top: 18,
    right: 18,
    width: 28,
    height: 28,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: '#66F2B8',
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    width: 28,
    height: 28,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#66F2B8',
  },
  cornerBottomRight: {
    position: 'absolute',
    right: 18,
    bottom: 18,
    width: 28,
    height: 28,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#66F2B8',
  },
  detectionBox: {
    position: 'absolute',
    left: '28%',
    top: '32%',
    width: '38%',
    height: '34%',
    borderWidth: 2,
    borderColor: '#66F2B8',
    borderRadius: 10,
    backgroundColor: 'rgba(102, 242, 184, 0.08)',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  detectionLabel: {
    marginTop: -26,
    backgroundColor: '#66F2B8',
    color: '#08100D',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 12,
    fontWeight: '900',
  },
  trackingDot: {
    position: 'absolute',
    left: '55%',
    top: '50%',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFCF5A',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  trackingTrail: {
    position: 'absolute',
    left: '42%',
    top: '56%',
    width: '24%',
    height: 1,
    backgroundColor: '#FFCF5A',
    opacity: 0.75,
  },
  liveBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF5B4A',
  },
  liveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900',
  },
  extractingText: {
    color: '#40312A',
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '800',
    textAlign: 'center',
  },
  analysisCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 16,
  },
  analysisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  cardKicker: {
    color: '#C87445',
    fontSize: 12,
    fontWeight: '900',
  },
  cardTitle: {
    color: '#33241C',
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
    marginTop: 4,
  },
  confidenceBadge: {
    backgroundColor: '#E5F6E8',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  confidenceText: {
    color: '#25733E',
    fontSize: 14,
    fontWeight: '900',
  },
  analysisList: {
    gap: 10,
  },
  analysisRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8EF',
    borderRadius: 14,
    padding: 12,
    gap: 10,
  },
  statusDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#66B87A',
  },
  analysisLabel: {
    flex: 1,
    color: '#6D5B50',
    fontSize: 14,
    fontWeight: '800',
  },
  analysisValue: {
    color: '#33241C',
    fontSize: 14,
    fontWeight: '900',
  },
  statsGrid: {
    gap: 14,
  },
  statCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 8,
  },
  statLabel: {
    color: '#80685B',
    fontSize: 14,
    fontWeight: '800',
  },
  statValue: {
    color: '#33241C',
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '900',
  },
  statHint: {
    color: '#A08F84',
    fontSize: 13,
    fontWeight: '700',
  },
});
