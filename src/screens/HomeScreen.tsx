import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors, spacing } from '../theme';
import { products } from '../data/menu';
import ProductCard from '../components/ProductCard';
import { useNavigation } from '@react-navigation/native';
import { campaigns } from '../data/campaigns';
import { Image } from 'expo-image';
import AuthHero from '../components/AuthHero';

export default function HomeScreen() {
  const nav = useNavigation<any>();
  const featured = products.slice(0, 6);

  return (
    <ScrollView contentContainerStyle={s.container}>
      {/* Guest → Join/Sign In banner, Logged-in → Loyalty banner */}
      <AuthHero />

      {/* Campaigns slider */}
      <Text style={s.section}>Campaigns</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: spacing.l }}
      >
        {campaigns.map(c => (
          <TouchableOpacity
            key={c.id}
            onPress={() => nav.navigate('CampaignDetail', { id: c.id })}
            activeOpacity={0.9}
            style={{ marginRight: 12 }}
          >
            <Image
  source={{ uri: c.imageUrl }}
  style={{ width: 260, height: 140, borderRadius: 12 }}
  contentFit="cover"
  cachePolicy="disk"
/>

          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Favourites grid */}
      <Text style={s.section}>Season Favourites</Text>
      <View style={s.grid}>
        {featured.map(p => (
          <ProductCard
            key={p.id}
            item={p}
            onPress={() => nav.navigate('ProductDetail', { id: p.id })}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.m,
    paddingTop: spacing.m,
    paddingBottom: spacing.xl,
  },
  section: { fontSize: 16, fontWeight: '700', marginBottom: 10, color: colors.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
});
