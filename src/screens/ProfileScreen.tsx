import { View, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '../state/useAuth';
import { colors, radius } from '../theme';

export default function ProfileScreen() {
  const { isLoggedIn, logout } = useAuth();
  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center', gap:16 }}>
      <Text>{isLoggedIn ? 'Logged in' : 'Guest'}</Text>
      {isLoggedIn && (
        <TouchableOpacity onPress={logout} style={{ backgroundColor: colors.primary, paddingHorizontal:20, paddingVertical:12, borderRadius: radius.m }}>
          <Text style={{ color:'#fff', fontWeight:'700' }}>Log out</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
