import { View, Text, StyleSheet, FlatList } from 'react-native';
import { colors, spacing, radius } from '../theme';
import { Ionicons } from '@expo/vector-icons';

// Dummy data (sonradan backend’den çekeceğiz)
const history = [
  { id: '1', date: '2025-08-01', product: 'Flat White', stars: 1 },
  { id: '2', date: '2025-08-03', product: 'Latte', stars: 1 },
];

export default function LoyaltyScreen() {
  const totalStars = history.reduce((sum, h) => sum + h.stars, 0);
  const freeDrinks = Math.floor(totalStars / 5);
  const starsToNext = 5 - (totalStars % 5);

  return (
    <View style={s.container}>
      <View style={s.headerCard}>
        <Ionicons name="star" size={32} color="#FFD700" />
        <View style={{ marginLeft: spacing.m }}>
          <Text style={s.headerTitle}>{totalStars} Stars</Text>
          <Text style={s.headerSub}>
            {freeDrinks} free drinks · {starsToNext} more to next reward
          </Text>
        </View>
      </View>

      <Text style={s.sectionTitle}>History</Text>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
        renderItem={({ item }) => (
          <View style={s.historyItem}>
            <Ionicons name="cafe-outline" size={22} color={colors.primary} />
            <View style={{ flex: 1, marginLeft: spacing.m }}>
              <Text style={s.product}>{item.product}</Text>
              <Text style={s.date}>{item.date}</Text>
            </View>
            <Text style={s.stars}>+{item.stars}</Text>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: spacing.s }} />}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing.m },
  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    padding: spacing.m,
    borderRadius: radius.m,
  },
  headerTitle: { color: '#fff', fontWeight: '800', fontSize: 20 },
  headerSub: { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginVertical: spacing.m },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: spacing.m,
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: '#eee',
  },
  product: { fontSize: 14, fontWeight: '600', color: colors.text },
  date: { fontSize: 12, color: colors.subtext },
  stars: { fontWeight: '800', color: colors.primary },
});
