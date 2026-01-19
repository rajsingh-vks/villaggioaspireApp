import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import HotelsTab from '../screens/Home/tabs/HotelsTab';
import MealsTab from '../screens/Home/tabs/MealsTab';
import OffersTab from '../screens/Home/tabs/OffersTab';
import RewardsTab from '../screens/Home/tabs/RewardsTab';
import colors from '../theme/colors';

const Tab = createMaterialTopTabNavigator();

export default function HomeTopTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarIndicatorStyle: {
          backgroundColor: colors.primary,
          height: 3,
        },
        tabBarLabelStyle: {
          fontWeight: '700',
          textTransform: 'none',
        },
        tabBarStyle: {
          backgroundColor: '#fff',
        },
      }}
    >
      <Tab.Screen name="Hotels" component={HotelsTab} />
      <Tab.Screen name="Meals" component={MealsTab} />
      <Tab.Screen name="Offers" component={OffersTab} />
      <Tab.Screen name="Rewards" component={RewardsTab} />
    </Tab.Navigator>
  );
}
