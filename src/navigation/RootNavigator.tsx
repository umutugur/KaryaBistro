import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import ProductDetailModal from '../screens/ProductDetailModal';
import CampaignDetailScreen from '../screens/CampaignDetailScreen';
import LoyaltyScreen from '../screens/LoyaltyScreen';
import SignInModal from '../screens/SignInModal';
import RegisterModal from '../screens/RegisterModal';
import NotificationsScreen from '../screens/NotificationsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Main" component={TabNavigator} options={{ headerShown:false }} />
      <Stack.Screen name="ProductDetail" component={ProductDetailModal} options={{ presentation:'modal', title:'Product' }} />
      <Stack.Screen name="CampaignDetail" component={CampaignDetailScreen} options={{ title:'Campaign' }} />
      <Stack.Screen name="Loyalty" component={LoyaltyScreen} options={{ title:'Loyalty' }} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} options={{title:'Notifications'}}/>
      <Stack.Screen name="Profile" component={ProfileScreen} options={{title:'Profile'}}/>
      {/* 👇 bottom-sheet tarzı: şeffaf arka plan + kendi animasyonumuz */}
      <Stack.Screen
        name="SignIn"
        component={SignInModal}
        options={{
          headerShown: false,
          presentation: 'transparentModal',
          contentStyle: { backgroundColor: 'rgba(0,0,0,0.35)' },
          animation: 'fade',
        }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterModal}
        options={{
          headerShown: false,
          presentation: 'transparentModal',
          contentStyle: { backgroundColor: 'rgba(0,0,0,0.35)' },
          animation: 'fade',
        }}
      />
    </Stack.Navigator>
  );
}
