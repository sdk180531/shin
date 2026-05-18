import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COL } from '../data/mock';

import HomeScreen from '../screens/HomeScreen';
import ItemDetailScreen from '../screens/ItemDetailScreen';
import CommunityScreen from '../screens/CommunityScreen';
import ChatScreen from '../screens/ChatScreen';
import ChatRoomScreen from '../screens/ChatRoomScreen';
import MyDaangnScreen from '../screens/MyDaangnScreen';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const ChatStack = createNativeStackNavigator();

function HomeNav() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="Home" component={HomeScreen} />
      <HomeStack.Screen name="ItemDetail" component={ItemDetailScreen} />
    </HomeStack.Navigator>
  );
}

function ChatNav() {
  return (
    <ChatStack.Navigator screenOptions={{ headerShown: false }}>
      <ChatStack.Screen name="ChatList" component={ChatScreen} />
      <ChatStack.Screen name="ChatRoom" component={ChatRoomScreen} />
    </ChatStack.Navigator>
  );
}

const TABS = [
  { name: 'HomeTab',    label: '홈',      component: HomeNav,        icon: 'home',      outline: 'home-outline' },
  { name: 'Community', label: '동네생활', component: CommunityScreen, icon: 'newspaper', outline: 'newspaper-outline' },
  { name: 'ChatTab',   label: '채팅',     component: ChatNav,         icon: 'chatbubble',outline: 'chatbubble-outline' },
  { name: 'MyDaangn', label: '나의당근', component: MyDaangnScreen,  icon: 'person',    outline: 'person-outline' },
];

export default function Navigator() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const tab = TABS.find(t => t.name === route.name);
        return {
          headerShown: false,
          tabBarActiveTintColor: COL.primary,
          tabBarInactiveTintColor: COL.ink3,
          tabBarLabelStyle: { fontSize: 10.5, fontWeight: '500', marginBottom: 2, letterSpacing: -0.2 },
          tabBarStyle: {
            backgroundColor: COL.surface,
            borderTopWidth: 1,
            borderTopColor: COL.line,
            height: 60 + insets.bottom,
            paddingBottom: insets.bottom || 4,
            paddingTop: 6,
          },
          tabBarIcon: ({ focused, color }) => (
            <Ionicons name={focused ? tab.icon : tab.outline} size={24} color={color} />
          ),
          tabBarLabel: tab?.label,
        };
      }}
    >
      {TABS.map(t => <Tab.Screen key={t.name} name={t.name} component={t.component} />)}
    </Tab.Navigator>
  );
}
