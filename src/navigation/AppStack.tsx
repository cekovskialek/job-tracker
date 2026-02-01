import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ApplicationsListScreen from '../screens/app/ApplicationsListScreen';
import ApplicationFormScreen from '../screens/app/ApplicationFormScreen';
import ApplicationDetailsScreen from '../screens/app/ApplicationDetailsScreen';
import InterviewPrepScreen from '../screens/app/InterviewPrepScreen';
import ProfileScreen from '../screens/app/ProfileScreen';
import GoalsScreen from '../screens/app/GoalsScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Applications"
        component={ApplicationsListScreen}
        options={{ title: 'My Applications' }}
      />
      <Stack.Screen
        name="ApplicationForm"
        component={ApplicationFormScreen}
        options={{ title: 'Add / Edit' }}
      />
      <Stack.Screen
        name="ApplicationDetails"
        component={ApplicationDetailsScreen}
        options={{ title: 'Details' }}
      />
      <Stack.Screen
        name="InterviewPrep"
        component={InterviewPrepScreen}
        options={{ title: 'Interview Prep' }}
      />
      <Stack.Screen
        name="Goals"
        component={GoalsScreen}
        options={{ title: 'Career Goals' }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Stack.Navigator>
  );
}
