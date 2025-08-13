// src/components/ProductCard.tsx
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { useFavorites } from '../state/useFavorites';
import { money } from '../utils/currency';
import { Image } from 'expo-image';
import type { Product } from '../data/menu';

// İstersen Item'ı Product'tan türet:
type Item = Pick<Product, 'id' | 'name' | 'price' | 'imageUrl' | 'imageLocal'>;
// Eğer Product import etmek istemezsen, aşağıdaki basit tanım da olur:
// type Item = { id: string; name: string; price: number; imageUrl?: string; imageLocal?: number };

export default function ProductCard({ item, onPress }: { item: Item; onPress: () => void }) {
  // Favori state erişimi
  const isFav = useFavorites(s => s.isFav)(item.id);
  const toggle = useFavorites(s => s.toggle);

  // Kaynak önceliği: local -> remote -> placeholder
  const source =
    item.imageLocal ??
    (item.imageUrl ? { uri: item.imageUrl } : require('../assets/placeholder.png')); // placeholder yoksa bu satırı kaldır

  return (
    <TouchableOpacity style={s.card} onPress={onPress} activeOpacity={0.9}>
      <Image
        source={source}
        style={s.img}
        contentFit="cover"
        transition={150}
        cachePolicy="disk"
        accessibilityLabel={item.name}
      />
      <Text style={s.name} numberOfLines={2}>
        {item.name}
      </Text>
      <View style={s.row}>
        <Text style={s.price}>{money(item.price)}</Text>
        <TouchableOpacity onPress={() => toggle(item.id)} accessibilityRole="button">
          <Ionicons
            name={isFav ? 'heart' : 'heart-outline'}
            size={18}
            color={isFav ? colors.heart : colors.subtext}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: radius.m,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: spacing.l,
    overflow: 'hidden',
  },
  img: { width: '100%', height: 110, backgroundColor: '#f3f3f3' },
  name: {
    color: '#2E2E2E',
    fontSize: 14,
    fontWeight: '600',
    minHeight: 40,
    paddingHorizontal: spacing.m,
    marginTop: spacing.s,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.m,
    paddingBottom: spacing.m,
    marginTop: 6,
  },
  price: { color: colors.text, fontWeight: '700' },
});
