import { useMemo, useState } from 'react';
import { View, TextInput, StyleSheet, ScrollView, Text } from 'react-native';
import { categories, products } from '../data/menu';
import CategoryChips from '../components/CategoryChips';
import ProductCard from '../components/ProductCard';
import { spacing, colors } from '../theme';
import { useNavigation } from '@react-navigation/native';

export default function MenuScreen(){
  const [cat, setCat] = useState<string>(categories[0]);
  const [q, setQ] = useState('');
  const nav = useNavigation<any>();

  const filtered = useMemo(()=>products
    .filter(p=>p.category===cat)
    .filter(p=>p.name.toLowerCase().includes(q.toLowerCase())),[cat,q]);

  return (
    <ScrollView contentContainerStyle={{ paddingBottom: spacing.xl }}>
      <CategoryChips items={categories as unknown as string[]} active={cat} onChange={setCat}/>
      <View style={s.searchWrap}>
        <TextInput placeholder="Search product" value={q} onChangeText={setQ} style={s.search}/>
      </View>
      <View style={s.grid}>
        {filtered.map(p=>(
          <ProductCard key={p.id} item={p} onPress={()=>nav.navigate('ProductDetail',{ id:p.id })}/>
        ))}
        {filtered.length===0 && <Text style={{ margin:spacing.m, color:colors.subtext }}>No results</Text>}
      </View>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  searchWrap:{ paddingHorizontal: spacing.m, marginBottom: spacing.s },
  search:{ backgroundColor:'#fff', borderWidth:1, borderColor:'#eee', height:44, borderRadius:12, paddingHorizontal:12 },
  grid:{ paddingHorizontal: spacing.m, flexDirection:'row', flexWrap:'wrap', justifyContent:'space-between', marginTop:spacing.m },
});
