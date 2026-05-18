import React, { useState, useRef } from 'react';
import { View, Text, Image, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { MESSAGES } from '../data/mock';

export default function ChatRoomScreen({ route, navigation }) {
  const { chat } = route.params;
  const insets = useSafeAreaInsets();
  const [msgs, setMsgs] = useState(MESSAGES[chat.id] ?? []);
  const [text, setText] = useState('');
  const listRef = useRef(null);

  function send() {
    if (!text.trim()) return;
    setMsgs(prev => [...prev, { id: `m${Date.now()}`, text: text.trim(), isMine: true, time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }) }]);
    setText('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <TouchableOpacity style={styles.hBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color="#1D1D1D" />
        </TouchableOpacity>
        <Text style={styles.hTitle}>{chat.partner}</Text>
        <TouchableOpacity style={styles.hBtn}><Ionicons name="ellipsis-horizontal" size={24} color="#1D1D1D" /></TouchableOpacity>
      </View>

      {/* 상품 정보 바 */}
      <TouchableOpacity style={styles.itemBar}>
        <Image source={{ uri: chat.item.image }} style={styles.itemImg} />
        <View style={styles.itemInfo}>
          <Text style={styles.itemName} numberOfLines={1}>{chat.item.title}</Text>
          <Text style={styles.itemPrice}>{chat.item.price.toLocaleString('ko-KR')}원</Text>
        </View>
        <TouchableOpacity style={styles.reviewBtn}><Text style={styles.reviewTxt}>거래 후기 보내기</Text></TouchableOpacity>
      </TouchableOpacity>
      <View style={styles.barDiv} />

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <FlatList
          ref={listRef}
          data={msgs}
          keyExtractor={m => m.id}
          contentContainerStyle={styles.msgList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          renderItem={({ item: msg }) => (
            <View style={[styles.bubbleRow, msg.isMine && styles.bubbleRowMe]}>
              {!msg.isMine && <Image source={{ uri: chat.avatar }} style={styles.bubbleAvatar} />}
              <View style={[msg.isMine ? styles.bubbleWrapMe : styles.bubbleWrapOther]}>
                <View style={[styles.bubble, msg.isMine ? styles.bubbleMe : styles.bubbleOther]}>
                  <Text style={[styles.bubbleTxt, msg.isMine && styles.bubbleTxtMe]}>{msg.text}</Text>
                </View>
                <Text style={[styles.time, msg.isMine && styles.timeMe]}>{msg.time}</Text>
              </View>
            </View>
          )}
        />
        <View style={[styles.inputBar, { paddingBottom: insets.bottom || 12 }]}>
          <TouchableOpacity style={styles.plusBtn}><Ionicons name="add-circle-outline" size={26} color="#9E9E9E" /></TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="메시지 보내기"
            placeholderTextColor="#BDBDBD"
            value={text}
            onChangeText={setText}
            multiline
            maxLength={300}
          />
          <TouchableOpacity style={[styles.sendBtn, text.trim() && styles.sendBtnOn]} onPress={send} disabled={!text.trim()}>
            <Ionicons name="arrow-up" size={20} color={text.trim() ? '#fff' : '#BDBDBD'} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  flex: { flex: 1 },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E5E5E5' },
  hBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  hTitle: { fontSize: 16, fontWeight: '700', color: '#1D1D1D' },
  itemBar: { flexDirection: 'row', alignItems: 'center', padding: 12, paddingHorizontal: 16, gap: 10 },
  itemImg: { width: 44, height: 44, borderRadius: 6, backgroundColor: '#F5F5F5' },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: '600', color: '#1D1D1D' },
  itemPrice: { fontSize: 13, color: '#9E9E9E', marginTop: 2 },
  reviewBtn: { borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 6 },
  reviewTxt: { fontSize: 12, fontWeight: '600', color: '#424242' },
  barDiv: { height: 1, backgroundColor: '#F5F5F5' },
  msgList: { padding: 16, gap: 12 },
  bubbleRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8 },
  bubbleRowMe: { flexDirection: 'row-reverse' },
  bubbleAvatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#F5F5F5' },
  bubbleWrapMe: { maxWidth: '72%', alignItems: 'flex-end', gap: 3 },
  bubbleWrapOther: { maxWidth: '72%', alignItems: 'flex-start', gap: 3 },
  bubble: { borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  bubbleMe: { backgroundColor: '#FF6F0F', borderBottomRightRadius: 4 },
  bubbleOther: { backgroundColor: '#F5F5F5', borderBottomLeftRadius: 4 },
  bubbleTxt: { fontSize: 15, color: '#1D1D1D', lineHeight: 21 },
  bubbleTxtMe: { color: '#fff' },
  time: { fontSize: 11, color: '#BDBDBD' },
  timeMe: { alignSelf: 'flex-end' },
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#F0F0F0', gap: 8, backgroundColor: '#fff' },
  plusBtn: { paddingBottom: 4 },
  input: { flex: 1, maxHeight: 100, borderRadius: 20, backgroundColor: '#F5F5F5', paddingHorizontal: 14, paddingVertical: 10, fontSize: 15, color: '#1D1D1D' },
  sendBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center' },
  sendBtnOn: { backgroundColor: '#FF6F0F' },
});
