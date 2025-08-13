import { useRoute } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { products } from '../data/menu';
import { colors, spacing, radius } from '../theme';
import { money } from '../utils/currency';

export default function ProductDetailModal(){
  const route = useRoute<any>();
  const product = products.find(p=>p.id === route.params?.id);
  if(!product) return null;

  return (
    <View style={s.container}>
      <Text style={s.title}>{product.name}</Text>
      {product.desc && <Text style={s.desc}>{product.desc}</Text>}
      <Text style={s.price}>{money(product.price)}</Text>
      <TouchableOpacity style={s.cta}>
        <Text style={{ color:'#fff', fontWeight:'700' }}>Add to Basket</Text>
      </TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  container:{ flex:1, padding: spacing.l, backgroundColor:'#fff' },
  title:{ fontSize:20, fontWeight:'800', color:colors.text },
  desc:{ marginTop:8, color:colors.subtext },
  price:{ marginTop:16, fontWeight:'800', fontSize:18 },
  cta:{ marginTop:'auto', backgroundColor: colors.primary, height:52, borderRadius: radius.m, alignItems:'center', justifyContent:'center' },
});
