import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import ScreenNames from './screenNames';
import AuthStackNavigator from './authStackNavigator';

import SplashScreen from '@screens/splash';
import BottomTabNavigator from './bottomTabNavigator';
import CreateSaleInvoiceScreen from '@screens/transactionMenue/createSaleInvoice';
import ItemScreen from '@screens/item';
import TransactionMenuScreen from '@screens/transactionMenue';
import CategoryScreen from '@screens/category';
import InvoiceListScreen from '@screens/transactionMenue/invoiceList';

const Stack = createStackNavigator();

const MainStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName={ScreenNames.Splash}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={ScreenNames.Splash} component={SplashScreen} />
      <Stack.Screen name={ScreenNames.Auth} component={AuthStackNavigator} />
      <Stack.Screen
        name={ScreenNames.BottomTabs}
        component={BottomTabNavigator}
      />
      <Stack.Screen
        name={ScreenNames.CreateSaleInvoice}
        component={CreateSaleInvoiceScreen}
      />
      <Stack.Screen
        name={ScreenNames.InvoiceList}
        component={InvoiceListScreen}
      />
      <Stack.Screen name={ScreenNames.Item} component={ItemScreen} />
      <Stack.Screen
        name={ScreenNames.Transaction}
        component={TransactionMenuScreen}
      />
      <Stack.Screen name={ScreenNames.Category} component={CategoryScreen} />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
