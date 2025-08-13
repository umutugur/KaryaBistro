import { RouteProp, useRoute } from '@react-navigation/native';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { campaigns } from '../data/campaigns';
import { colors, spacing, radius } from '../theme';

export default function CampaignDetailScreen() {
  const route = useRoute<any>();
  const id = route.params?.id as string;
  const item = campaigns.find(c => c.id === id);
  if (!item) return null;

  return (
    <ScrollView contentContainerStyle={{ padding: spacing.m }}>
      <Image source={{ uri: item.imageUrl }} style={s.banner} />
      <Text style={s.title}>{item.title}</Text>
      {item.body ? <Text style={s.body}>{item.body}</Text> : null}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  banner: { width: '100%', height: 220, borderRadius: radius.m, marginBottom: spacing.m },
  title: { fontSize: 20, fontWeight: '800', color: colors.text, marginBottom: 8 },
  body: { color: colors.subtext, lineHeight: 20 },
});
