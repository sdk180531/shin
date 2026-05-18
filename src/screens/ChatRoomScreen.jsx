import React, { useState, useRef } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COL, MESSAGES, won } from '../data/mock';

function Bubble({ msg, chat }) {
  const me = msg.from === 'me';
  const t = msg.t < 60 ? `${msg.t}m` : `${Math.floor(msg.t / 60)}h`;
  return (
    <View style={[s.bubbleRow, me && s.bubbleRowMe]}>
      {!me && (
        <View style={[s.avatar, { backgroundColor: chat.bg }]}>
          <Text style={{ fontSize: 14 }}>{chat.emoji}</Text>
        </View>
      )}
      <View style={me ? s.bubbleWrapMe : s.bubbleWrapOther}>
        <View style={[s.bubble, me ? s.bubbleMe : s.bubbleOther]}>
          <Text style={[s.bubbleTxt, me && s.bubbleTxtMe]}>{msg.text}</Text>
        </View>
        <Text style={[s.bubbleTime, me && s.bubbleTimeMe]}>{t}</Text>
      </View>
    </View>
  );
}

export default function ChatRoomScreen({ route, navigation }) {
  const { chat } = route.params;
  const insets = useSafeAreaInsets();
  const [msgs, setMsgs] = useState(MESSAGES[chat.id] ?? [
    { from: 'them', text: '안녕하세요!', t: 60 },
    { from: 'me', text: '안녕하세요 :)', t: 55 },
    { from: 'them', text: chat.lastMsg, t: chat.timeAgo },
  ]);
  const [input, setInput] = useState('');
  const listRef = useRef(null);

  function send() {
    if (!input.trim()) return;
    setMsgs(prev => [...prev, { from: 'me', text: input.trim(), t: 0 }]);
    setInput('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
  }

  return (
    <View style={[s.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={COL.surface} />

      {/* 헤더 */}
      <View style={s.header}>
        <TouchableOpacity style={s.hBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color={COL.ink} />
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 4 }}>
          <Text style={s.hTitle}>{chat.name}</Text>
          <Text style={[s.hSub, { color: chat.online ? COL.good : COL.ink3 }]}>
            {chat.online ? '온라인' : `${chat.timeAgo}분 전 활동`}
          </Text>
        </View>
        <TouchableOpacity style={s.hBtn}><Ionicons name="ellipsis-horizontal" size={22} color={COL.ink} /></TouchableOpacity>
      </View>

      {/* 상품 배너 */}
      <View style={s.itemBar}>
        <View style={[s.itemEmoji, { backgroundColor: chat.item.bg }]}>
          <Text style={{ fontSize: 22 }}>{chat.item.emoji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={s.itemStatus}>판매중</Text>
          <Text style={s.itemPrice}>{won(chat.item.price)}</Text>
        </View>
        <TouchableOpacity style={s.proceedBtn}><Text style={s.proceedTxt}>거래 진행</Text></TouchableOpacity>
      </View>
      <View style={{ height: 1, backgroundColor: COL.lineSoft }} />

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <FlatList
          ref={listRef}
          data={msgs}
          keyExtractor={(_, i) => String(i)}
          contentContainerStyle={s.msgList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          ListHeaderComponent={<Text style={s.dateLabel}>오늘</Text>}
          renderItem={({ item: msg }) => <Bubble msg={msg} chat={chat} />}
        />
        <View style={[s.inputBar, { paddingBottom: insets.bottom || 12 }]}>
          <TouchableOpacity style={s.plusBtn}>
            <Ionicons name="add-circle-outline" size={26} color={COL.ink3} />
          </TouchableOpacity>
          <TextInput
            style={s.input}
            placeholder="메시지를 입력하세요"
            placeholderTextColor={COL.ink3}
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={300}
            onSubmitEditing={send}
          />
          <TouchableOpacity
            style={[s.sendBtn, input.trim() && s.sendBtnOn]}
            onPress={send}
            disabled={!input.trim()}
          >
            <Ionicons name="arrow-up" size={18} color={input.trim() ? '#fff' : COL.ink3} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COL.bg },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4, borderBottomWidth: 1, borderBottomColor: COL.line, backgroundColor: COL.surface },
  hBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  hTitle: { fontSize: 15, fontWeight: '700', color: COL.ink, letterSpacing: -0.3 },
  hSub: { fontSize: 11, marginTop: 1 },
  itemBar: { flexDirection: 'row', alignItems: 'center', padding: 12, paddingHorizontal: 16, gap: 10, backgroundColor: COL.surface },
  itemEmoji: { width: 44, height: 44, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  itemStatus: { fontSize: 12, color: COL.ink3 },
  itemPrice: { fontSize: 14, fontWeight: '700', color: COL.ink, letterSpacing: -0.3 },
  proceedBtn: { borderWidth: 1, borderColor: COL.line, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 6 },
  proceedTxt: { fontSize: 12, fontWeight: '600', color: COL.ink2 },
  msgList: { padding: 16, gap: 8 },
  dateLabel: { textAlign: 'center', fontSize: 11, color: COL.ink3, marginBottom: 12 },
  bubbleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 4 },
  bubbleRowMe: { flexDirection: 'row-reverse' },
  avatar: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  bubbleWrapMe: { maxWidth: '70%', alignItems: 'flex-end', gap: 2 },
  bubbleWrapOther: { maxWidth: '70%', alignItems: 'flex-start', gap: 2 },
  bubble: { borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8 },
  bubbleMe: { backgroundColor: COL.primary, borderBottomRightRadius: 4 },
  bubbleOther: { backgroundColor: COL.surface, borderWidth: 1, borderColor: COL.line, borderBottomLeftRadius: 4 },
  bubbleTxt: { fontSize: 14, color: COL.ink, lineHeight: 20 },
  bubbleTxtMe: { color: '#fff' },
  bubbleTime: { fontSize: 10, color: COL.ink3 },
  bubbleTimeMe: { alignSelf: 'flex-end' },
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingTop: 8, borderTopWidth: 1, borderTopColor: COL.line, backgroundColor: COL.surface, gap: 8 },
  plusBtn: { paddingBottom: 4 },
  input: { flex: 1, maxHeight: 100, height: 38, borderRadius: 19, backgroundColor: COL.lineSoft, borderWidth: 1, borderColor: COL.line, paddingHorizontal: 14, paddingVertical: 8, fontSize: 14, color: COL.ink },
  sendBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: COL.lineSoft, alignItems: 'center', justifyContent: 'center' },
  sendBtnOn: { backgroundColor: COL.primary },
});
