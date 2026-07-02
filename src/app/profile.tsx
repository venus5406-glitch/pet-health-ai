import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

const petProfile = {
  name: '초코',
  species: '강아지',
  breed: '말티즈',
  age: '3살',
  weight: '4.2kg',
  guardian: '홍길동',
  lastHospitalVisit: '2026.06.18',
  healthNotes: [
    '최근 식사량 변화가 있어 하루 식사 횟수를 꾸준히 확인 중입니다.',
    '슬개골 부담을 줄이기 위해 높은 곳에서 뛰어내리지 않도록 관리합니다.',
    '낯선 소리에 예민할 때가 있어 충분한 휴식 공간을 마련해 주세요.',
  ],
  careGoals: [
    { title: '활동량 회복', description: '짧은 산책을 하루 2회로 나누어 부담 없이 움직이기' },
    { title: '규칙적인 식사', description: '하루 3회 식사 루틴을 유지하고 남긴 양 기록하기' },
    { title: '편안한 수면', description: '밤 시간 조용한 휴식 환경으로 수면 리듬 안정시키기' },
  ],
};

const profileRows = [
  { label: '종', value: petProfile.species },
  { label: '품종', value: petProfile.breed },
  { label: '나이', value: petProfile.age },
  { label: '몸무게', value: petProfile.weight },
  { label: '보호자', value: petProfile.guardian },
  { label: '최근 병원 방문일', value: petProfile.lastHospitalVisit },
];

export default function ProfileScreen() {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(Math.max(width - 40, 280), 760);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { width: contentWidth }]}>
      <View style={styles.hero}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>초</Text>
        </View>
        <View style={styles.heroText}>
          <Text style={styles.eyebrow}>PET PROFILE</Text>
          <Text style={styles.title}>{petProfile.name}</Text>
          <Text style={styles.subtitle}>
            {petProfile.breed} {petProfile.species}의 케어 정보를 따뜻하게 모아두었어요.
          </Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>기본 정보</Text>
        <View style={styles.infoGrid}>
          {profileRows.map((row) => (
            <View key={row.label} style={styles.infoRow}>
              <Text style={styles.infoLabel}>{row.label}</Text>
              <Text style={styles.infoValue}>{row.value}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.memoCard}>
        <Text style={styles.sectionTitle}>주요 건강 메모</Text>
        {petProfile.healthNotes.map((note) => (
          <View key={note} style={styles.memoRow}>
            <View style={styles.memoDot} />
            <Text style={styles.memoText}>{note}</Text>
          </View>
        ))}
      </View>

      <View style={styles.goalSection}>
        <Text style={styles.sectionTitle}>관리 목표</Text>
        {petProfile.careGoals.map((goal) => (
          <View key={goal.title} style={styles.goalCard}>
            <View style={styles.goalIcon}>
              <Text style={styles.goalIconText}>{goal.title.slice(0, 1)}</Text>
            </View>
            <View style={styles.goalText}>
              <Text style={styles.goalTitle}>{goal.title}</Text>
              <Text style={styles.goalDescription}>{goal.description}</Text>
            </View>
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
  hero: {
    backgroundColor: '#FFE6CF',
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: '#F5CFAE',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F1DDC9',
  },
  avatarText: {
    color: '#C87445',
    fontSize: 34,
    fontWeight: '900',
  },
  heroText: {
    flex: 1,
    gap: 5,
  },
  eyebrow: {
    color: '#9B5A35',
    fontSize: 13,
    fontWeight: '800',
  },
  title: {
    color: '#33241C',
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '900',
  },
  subtitle: {
    color: '#6D5B50',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 14,
  },
  sectionTitle: {
    color: '#33241C',
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '900',
  },
  infoGrid: {
    gap: 10,
  },
  infoRow: {
    backgroundColor: '#FFF8EF',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  infoLabel: {
    color: '#80685B',
    fontSize: 14,
    fontWeight: '800',
  },
  infoValue: {
    color: '#33241C',
    fontSize: 15,
    fontWeight: '900',
    textAlign: 'right',
  },
  memoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 12,
  },
  memoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  memoDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C87445',
    marginTop: 7,
  },
  memoText: {
    flex: 1,
    color: '#75675F',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600',
  },
  goalSection: {
    gap: 12,
  },
  goalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    flexDirection: 'row',
    gap: 14,
  },
  goalIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E5F6E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalIconText: {
    color: '#25733E',
    fontSize: 16,
    fontWeight: '900',
  },
  goalText: {
    flex: 1,
    gap: 4,
  },
  goalTitle: {
    color: '#33241C',
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '900',
  },
  goalDescription: {
    color: '#75675F',
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600',
  },
});
