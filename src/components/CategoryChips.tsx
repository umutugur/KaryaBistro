import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { colors, spacing, radius } from '../theme';
export default function CategoryChips({ items, active, onChange }:{
  items: string[]; active: string; onChange:(c:string)=>void;
}) {
  return (
    <View style={{ marginVertical: spacing.s }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.m }}>
        {items.map(c=>(
          <TouchableOpacity key={c} onPress={()=>onChange(c)} style={[s.chip, active===c && s.active]}>
            <Text style={[s.txt, active===c && s.activeTxt]}>{c}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
const s = StyleSheet.create({
  chip:{ paddingHorizontal:14, height:36, borderRadius:18, backgroundColor:colors.chipBg, marginRight:10, justifyContent:'center' },
  active:{ backgroundColor: colors.primary },
  txt:{ color:'#444', fontWeight:'600' },
  activeTxt:{ color:'#fff' },
});
