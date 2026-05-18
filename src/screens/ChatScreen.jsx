import React from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CHATS } from '../data/mock';

export default function ChatScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.title}>채팅</Text>
      </View>
      <FlatList
        data={CHATS}
        keyExtractor={c => c.id}
        renderItem={({ item, index }) => (
          <>
            <TouchableOpacity
              style={styles.row}
              onPress={() => navigation.navigate('ChatRoom', { chat: item })}
              activeOpacity={0.75}
            >
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={styles.content}>
                <View style={styles.top}>
                  <Text style={styles.name}>{item.partner}</Text>
                  <Text style={styles.time}>{item.time}</Text>
                </View>
                <Text style={styles.lastMsg} numberOfLines={1}>{item.lastMsg}</Text>
                <Text style={styles.itemTitle} numberOfLines={1}>{item.item.title}</Text>
              </View>
              <View style={styles.right}>
                <Image source={{ uri: item.item.image }} style={styles.itemImg} />
                {item.unread > 0 && (
                  <View style={styles.badge}><Text style={styles.badgeTxt}>{item.unread}</Text></View>
                )}
              </View>
            </TouchableOpacity>
            {index < CHATS.length - 1 && <View style={styles.divider} />}
          </>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 52, justifyContent: 'center', paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E5E5E5' },
  title: { fontSize: 17, fontWeight: '700', color: '#1D1D1D' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#F5F5F5' },
  content: { flex: 1, gap: 3 },
  top: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { fontSize: 15, fontWeight: '700', color: '#1D1D1D' },
  time: { fontSize: 12, color: '#BDBDBD' },
  lastMsg: { fontSize: 14, color: '#757575' },
  itemTitle: { fontSize: 12, color: '#BDBDBD' },
  right: { alignItems: 'flex-end', gap: 4 },
  itemImg: { width: 44, height: 44, borderRadius: 6, backgroundColor: '#F5F5F5' },
  badge: { backgroundColor: '#FF6F0F', borderRadius: 10, paddingHorizontal: 6, paddingVertical: 2, minWidth: 20, alignItems: 'center' },
  badgeTxt: { fontSize: 11, fontWeight: '700', color: '#fff' },
  divider: { height: 1, backgroundColor: '#F5F5F5', marginLeft: 78 },
});
