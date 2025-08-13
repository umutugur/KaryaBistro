import { View, Text, TouchableOpacity } from 'react-native';
import { useEffect } from 'react';
import { useNotifications } from '../state/useNotifications';

export default function NotificationsScreen() {
  const clear = useNotifications((s) => s.clear);
  const inc = useNotifications((s) => s.inc);

  useEffect(() => {
    // ekrana girince okundu say
    clear();
  }, []);

  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center', gap:16 }}>
      <Text>Notifications will be shown here</Text>
      <TouchableOpacity
        onPress={() => inc(1)}
        style={{ paddingHorizontal:16, paddingVertical:10, backgroundColor:'#eee', borderRadius:8 }}
      >
        <Text>Add dummy notification</Text>
      </TouchableOpacity>
    </View>
  );
}
