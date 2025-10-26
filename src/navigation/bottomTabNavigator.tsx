import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ScreenNames from './screenNames';
import ProfileScreen from '@screens/profile';
import DsahBoard from '@screens/DsahBoard';

import Colors from '@common/colors';

import CustomersScreen from '@screens/customer';

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 0,
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
          height: 70,
          paddingBottom: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string = '';

          if (route.name === ScreenNames.DsahBoard) {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === ScreenNames.Transaction) {
            iconName = focused ? 'receipt' : 'receipt-outline';
          } else if (route.name === ScreenNames.Profile) {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === ScreenNames.Category) {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === ScreenNames.Item) {
            iconName = focused ? 'cube' : 'cube-outline';
          } else if (route.name === ScreenNames.Customer) {
            iconName = focused ? 'people' : 'people-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.gray,
      })}
    >
      <Tab.Screen name={ScreenNames.DsahBoard} component={DsahBoard} />

      <Tab.Screen name={ScreenNames.Customer} component={CustomersScreen} />

      <Tab.Screen name={ScreenNames.Profile} component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
