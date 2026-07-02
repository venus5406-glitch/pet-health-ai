import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

type Card = {
  title: string;
  description: string;
  meta: string;
};

type PetCareScreenProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  heroIcon: string;
  cards: Card[];
};

export function PetCareScreen({ eyebrow, title, subtitle, heroIcon, cards }: PetCareScreenProps) {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(Math.max(width - 40, 280), 760);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={[styles.content, { width: contentWidth }]}>
      <View style={styles.hero}>
        <View style={styles.iconBubble}>
          <Text style={styles.heroIcon}>{heroIcon}</Text>
        </View>
        <View style={styles.heroText}>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </View>
      </View>

      <View style={styles.cardGrid}>
        {cards.map((card) => (
          <View key={card.title} style={styles.card}>
            <Text style={styles.cardMeta}>{card.meta}</Text>
            <Text style={styles.cardTitle}>{card.title}</Text>
            <Text style={styles.cardDescription}>{card.description}</Text>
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
    paddingTop: 48,
    paddingHorizontal: 20,
    paddingBottom: 120,
    gap: 20,
  },
  hero: {
    backgroundColor: '#FFE6CF',
    borderRadius: 24,
    padding: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: '#F5CFAE',
  },
  iconBubble: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIcon: {
    fontSize: 34,
  },
  heroText: {
    flex: 1,
    gap: 6,
  },
  eyebrow: {
    color: '#9B5A35',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    color: '#33241C',
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
  },
  subtitle: {
    color: '#6D5B50',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  cardGrid: {
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F1DDC9',
    gap: 8,
  },
  cardMeta: {
    color: '#C87445',
    fontSize: 12,
    fontWeight: '800',
  },
  cardTitle: {
    color: '#35261F',
    fontSize: 19,
    fontWeight: '800',
  },
  cardDescription: {
    color: '#75675F',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
});
