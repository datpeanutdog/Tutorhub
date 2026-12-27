import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/authContext';
import type {
  AppTabParamList,
  AuthStackParamList,
  RootStackParamList,
} from './types';
import { LoginScreen } from '../screens/LoginScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { SessionListScreen } from '../screens/SessionListScreen';
import { MyBookingsScreen } from '../screens/MyBookingSession';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SessionDetailsScreen } from '../screens/SessionDetailScreen';
import { BookSessionScreen } from '../screens/BookSessionScreen';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<AppTabParamList>();

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

function AppTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="SessionList"
        component={SessionListScreen}
        options={{ title: 'Sessions' }}
      />
      <Tab.Screen
        name="MyBookings"
        component={MyBookingsScreen}
        options={{ title: 'My Bookings' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

function MainNavigator() {
  return (
    <RootStack.Navigator>
      <RootStack.Screen
        name="Tabs"
        component={AppTabs}
        options={{ headerShown: false }}
      />
      <RootStack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
        options={{ title: 'Session Details' }}
      />
      <RootStack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={{ title: 'Book Session' }}
      />
    </RootStack.Navigator>
  );
}

export function RootNavigator() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {session ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
