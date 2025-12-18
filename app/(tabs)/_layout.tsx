import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#005696',
        tabBarInactiveTintColor: '#999',
        headerShown: false,
        tabBarStyle: {
            height: 60,
            paddingBottom: 10,
            paddingTop: 10,
        }
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => <Ionicons size={24} name={focused ? "home" : "home-outline"} color={color} />,
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: 'Courses',
          tabBarIcon: ({ color, focused }) => <Ionicons size={24} name={focused ? "book" : "book-outline"} color={color} />,
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          tabBarIcon: ({ color, focused }) => <Ionicons size={24} name={focused ? "chatbubble" : "chatbubble-outline"} color={color} />,
        }}
      />
       <Tabs.Screen
        name="health"
        options={{
          title: 'Health',
          tabBarIcon: ({ color, focused }) => <Ionicons size={24} name={focused ? "medkit" : "medkit-outline"} color={color} />,
        }}
      />
       <Tabs.Screen
        name="shop"
        options={{
          title: 'Shop',
          tabBarIcon: ({ color, focused }) => <Ionicons size={24} name={focused ? "bag" : "bag-outline"} color={color} />,
        }}
      />
      {/* Hide existing explore if not used or map it */}
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
