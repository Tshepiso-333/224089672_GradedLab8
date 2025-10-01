import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { AppProvider } from './context/AppContext';
import ProjectsScreen from './screens/ProjectsScreen';
import TasksScreen from './screens/TasksScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function TasksStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="TasksMain" component={TasksScreen} options={{ title: 'Tasks' }} />
    </Stack.Navigator>
  );
}

function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="Projects" component={ProjectsScreen} />
          <Tab.Screen name="Tasks" component={TasksStack} />
        </Tab.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

export default App;