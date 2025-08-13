import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import MenuScreen from '../screens/MenuScreen';
import CampaignsScreen from '../screens/CampaignsScreen';
import StoreScreen from '../screens/StoreScreen';
import QrPayScreen from '../screens/QrPayScreen';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';
import { Image, View, TouchableOpacity, Text } from 'react-native';
import { useNotifications } from '../state/useNotifications'; // 👈

const Tab = createBottomTabNavigator();

function LogoTitle() {
  return (
    <Image
      source={require('../assets/logo.png')}
      style={{ width: 160, height: 54, resizeMode: 'contain' }} // biraz daha büyüttüm
    />
  );
}

function HeaderActions({ navigation }: any) {
  const unread = useNotifications((s) => s.unread);

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 12 }}>
      <TouchableOpacity onPress={() => navigation.navigate('Notifications')} style={{ marginRight: 16 }}>
        <View>
          <Ionicons name="notifications-outline" size={24} color={colors.text} />
          {unread > 0 && (
            <View
              style={{
                position: 'absolute',
                right: -6,
                top: -4,
                minWidth: 16,
                height: 16,
                borderRadius: 8,
                backgroundColor: '#E53935',
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 3,
              }}
            >
              <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700' }}>
                {unread > 99 ? '99+' : unread}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
        <Ionicons name="person-outline" size={24} color={colors.text} />
      </TouchableOpacity>
    </View>
  );
}

export default function TabNavigator({ navigation }: any) {
  return (
    <Tab.Navigator
      screenOptions={{
        headerTitle: () => <LogoTitle />,
        headerTitleAlign: 'center',
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: { backgroundColor: colors.tabBar },
        headerRight: () => <HeaderActions navigation={navigation} />, // 👈
      }}
    >
      {/* ... mevcut Tab.Screen'ler aynı */}
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Menu"
        component={MenuScreen}
        options={{
          title: 'Menu',
          tabBarIcon: ({ color, size }) => <Ionicons name="cafe-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="QR"
        component={QrPayScreen}
        options={{
          title: 'Pay by QR',
          tabBarIcon: ({ color, size }) => <Ionicons name="qr-code-outline" size={size + 4} color={color} />,
        }}
      />
      <Tab.Screen
        name="Campaigns"
        component={CampaignsScreen}
        options={{
          title: 'Campaigns',
          tabBarIcon: ({ color, size }) => <Ionicons name="megaphone-outline" size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Store"
        component={StoreScreen}
        options={{
          title: 'Store',
          tabBarIcon: ({ color, size }) => <Ionicons name="storefront-outline" size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
