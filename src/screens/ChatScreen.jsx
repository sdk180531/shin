import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COL, CHATS, timeAgo } from '../data/mock';

function EmojiAvatar({ emoji, bg, size = 48, online }) {
  return (
    <View style={{ position: 'relative' }}>
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: size * 0.52 }}>{emoji}</Text>
      </View>
      {online && (
        <View style={{ position: 'absolute', bottom: 1, right: 1, width: 12, height: 12, borderRadius: 6, backgroundColor: COL.good, borderWidth: 2, borderColor: COL.bg }} />
      )}
    </View>
  );
}

function ChatRow({ chat, onPress, first }) {
  return (
    <TouchableOpacity style={[s.row, first && s.rowFirst]} onPress={onPress} activeOpacity={0.75}>
      <EmojiAvatar emoji={chat.emoji} bg={chat.bg} online={chat.online} />
      <View style={s.rowContent}>
        <View style={s.rowTop}>
          <Text style={s.name}>{chat.name}</Text>
          <Text style={{ marginLeft: 4, fontSize: 12, color: COL.ink3 }}>· {chat.item.title.slice(0, 8)}...</Text>
          <Text style={[s.time, { marginLeft: 'auto' }]}>{timeAgo(chat.timeAgo)}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={[s.lastMsg, chat.unread > 0 && s.lastMsgUnread]} numberOfLines={1}>{chat.lastMsg}</Text>
          {chat.unread > 0 && (
            <View style={s.badge}><Text style={s.badgeTxt}>{chat.unread}</Text></View>
          )}
        </View>
      </View>
      <View style={[s.itemBlock, { backgroundColor: chat.item.bg }]}>
        <Text style={{ fontSize: 18 }}>{chat.item.emoji}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function ChatScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState('all');
  const tabs = [{ id: 'all', label: '전체' }, { id: 'unread', label: '안읽음' }, { id: 'town', label: '동네' }];
  const items = tab === 'unread' ? CHATS.filter(c => c.unread > 0) : CHATS;

  return (
    <View style={[s.container, { paddingTop: insets.top, backgroundColor: COL.bg }]}>
      <StatusBar barStyle="dark-content" backgroundColor={COL.bg} />
      <View style={s.header}>
        <Text style={s.headerTitle}>채팅</Text>
        <View style={{ flexDirection: 'row', gap: 2 }}>
          <TouchableOpacity style={s.iconBtn}><Ionicons name="search-outline" size={22} color={COL.ink} /></TouchableOpacity>
          <TouchableOpacity style={s.iconBtn}><Ionicons name="menu-outline" size={22} color={COL.ink} /></TouchableOpacity>
        </View>
      </View>

      {/* 탭 */}
      <View style={s.tabRow}>
        {tabs.map(t => {
          const on = tab === t.id;
          return (
            <TouchableOpacity key={t.id} style={[s.chip, on && s.chipOn]} onPress={() => setTab(t.id)}>
              <Text style={[s.chipTxt, on && s.chipTxtOn]}>{t.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={items}
        keyExtractor={c => c.id}
        renderItem={({ item, index }) => (
          <ChatRow chat={item} first={index === 0} onPress={() => navigation.navigate('ChatRoom', { chat: item })} />
        )}
        ListEmptyComponent={
          <View style={s.empty}><Text style={{ fontSize: 36 }}>💬</Text><Text style={s.emptyTxt}>아직 채팅이 없어요</Text></View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  headerTitle: { fontSize: 19, fontWeight: '800', color: COL.ink, letterSpacing: -0.5 },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  tabRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingBottom: 12 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, backgroundColor: COL.surface, borderWidth: 1, borderColor: COL.line },
  chipOn: { backgroundColor: COL.ink, borderColor: COL.ink },
  chipTxt: { fontSize: 13, fontWeight: '500', color: COL.ink2 },
  chipTxtOn: { color: '#fff', fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 12, borderTopWidth: 1, borderTopColor: COL.lineSoft },
  rowFirst: { borderTopWidth: 0 },
  rowContent: { flex: 1, gap: 4 },
  rowTop: { flexDirection: 'row', alignItems: 'center' },
  name: { fontSize: 15, fontWeight: '700', color: COL.ink, letterSpacing: -0.3 },
  time: { fontSize: 11, color: COL.ink3 },
  lastMsg: { flex: 1, fontSize: 13.5, color: COL.ink2, lineHeight: 18 },
  lastMsgUnread: { color: COL.ink, fontWeight: '600' },
  badge: { backgroundColor: COL.primary, borderRadius: 9, minWidth: 18, height: 18, paddingHorizontal: 5, alignItems: 'center', justifyContent: 'center', marginLeft: 6 },
  badgeTxt: { fontSize: 11, fontWeight: '700', color: '#fff' },
  itemBlock: { width: 40, height: 40, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  empty: { alignItems: 'center', paddingTop: 80, gap: 12 },
  emptyTxt: { fontSize: 15, color: COL.ink3 },
});
