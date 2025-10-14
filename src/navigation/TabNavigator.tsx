import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AvailableRewardsScreen from '../screens/AvailableRewardsScreen';
import CollectedRewardsScreen from '../screens/CollectedRewardsScreen';

export type TabParamList = {
  Available: undefined;
  Collected: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const GiftIcon = ({ focused }: { focused: boolean }) => (
  <Text style={[styles.icon, focused && styles.iconFocused]}>🎁</Text>
);

const CheckIcon = ({ focused }: { focused: boolean }) => (
  <Text style={[styles.icon, focused && styles.iconFocused]}>✓</Text>
);

const TabNavigator: React.FC = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e0e0e0',
          paddingBottom: insets.bottom > 0 ? insets.bottom : 10,
          paddingTop: 10,
          height: 60 + (insets.bottom > 0 ? insets.bottom : 10),
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Available"
        component={AvailableRewardsScreen}
        options={{
          tabBarLabel: 'Available',
          tabBarIcon: GiftIcon,
        }}
      />
      <Tab.Screen
        name="Collected"
        component={CollectedRewardsScreen}
        options={{
          tabBarLabel: 'My Rewards',
          tabBarIcon: CheckIcon,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  icon: {
    fontSize: 24,
  },
  iconFocused: {
    transform: [{ scale: 1.1 }],
  },
});

export default TabNavigator;
