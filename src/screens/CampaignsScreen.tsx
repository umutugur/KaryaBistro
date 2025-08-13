import { FlatList, Image, Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { campaigns } from '../data/campaigns';
import { colors, spacing, radius } from '../theme';

export default function CampaignsScreen() {
  const nav = useNavigation<any>();

  return (
    <FlatList
      data={campaigns}
      keyExtractor={i => i.id}
      contentContainerStyle={{ padding: spacing.m, paddingBottom: spacing.xl }}
      renderItem={({ item }) => (
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => nav.navigate('CampaignDetail', { id: item.id })}
          style={s.card}
        >
          <Image source={{ uri: item.imageUrl }} style={s.image} />
          <View style={{ padding: spacing.m }}>
            <Text style={s.title}>{item.title}</Text>
            {item.body ? <Text style={s.body} numberOfLines={2}>{item.body}</Text> : null}
          </View>
        </TouchableOpacity>
      )}
      ItemSeparatorComponent={() => <View style={{ height: spacing.m }} />}
    />
  );
}

const s = StyleSheet.create({
  card: { backgroundColor: '#fff', borderRadius: radius.m, overflow: 'hidden', borderWidth: 1, borderColor: '#eee' },
  image: { width: '100%', height: 180 },
  title: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 4 },
  body: { color: colors.subtext },
});
