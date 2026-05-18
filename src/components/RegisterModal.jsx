import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Image, Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

const MAX = 10;

export default function RegisterModal({ visible, onClose }) {
  const insets = useSafeAreaInsets();
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [desc, setDesc] = useState('');
  const [isFree, setIsFree] = useState(false);
  const [photos, setPhotos] = useState([]);

  async function pickPhotos() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') { alert('사진 접근 권한이 필요합니다.'); return; }
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true, selectionLimit: MAX - photos.length, quality: 0.8 });
    if (!res.canceled) setPhotos(prev => [...prev, ...res.assets.map(a => a.uri)].slice(0, MAX));
  }

  function close() {
    onClose(); setTitle(''); setPrice(''); setDesc(''); setIsFree(false); setPhotos([]);
  }

  return (
    <Modal visible={visible} animationType="slide" statusBarTranslucent>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={[styles.container, { paddingTop: insets.top }]}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.hBtn} onPress={close}><Ionicons name="close" size={24} color="#1D1D1D" /></TouchableOpacity>
            <Text style={styles.hTitle}>내 물건 팔기</Text>
            <TouchableOpacity style={styles.hBtn} onPress={close}><Text style={styles.done}>완료</Text></TouchableOpacity>
          </View>
          <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
            {/* 사진 */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.photoRow}>
              {photos.length < MAX && (
                <TouchableOpacity style={styles.photoAdd} onPress={pickPhotos}>
                  <Ionicons name="camera-outline" size={28} color="#9E9E9E" />
                  <Text style={styles.photoCount}><Text style={styles.photoCountOn}>{photos.length}</Text>/{MAX}</Text>
                </TouchableOpacity>
              )}
              {photos.map((uri, i) => (
                <View key={uri} style={styles.photoItem}>
                  <Image source={{ uri }} style={styles.photoImg} />
                  {i === 0 && <View style={styles.mainBadge}><Text style={styles.mainBadgeTxt}>대표</Text></View>}
                  <TouchableOpacity style={styles.removeBtn} onPress={() => setPhotos(p => p.filter((_, j) => j !== i))}>
                    <Ionicons name="close-circle" size={20} color="#1D1D1D" />
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>
            <View style={styles.div} />
            <TextInput style={styles.titleInput} placeholder="글 제목" placeholderTextColor="#BDBDBD" value={title} onChangeText={setTitle} maxLength={40} />
            <View style={styles.div} />
            <View style={styles.priceRow}>
              <Ionicons name="pricetag-outline" size={20} color="#9E9E9E" />
              <TextInput style={styles.priceInput} placeholder="₩ 가격 (선택사항)" placeholderTextColor="#BDBDBD" value={isFree ? '' : price} onChangeText={setPrice} keyboardType="numeric" editable={!isFree} />
              <TouchableOpacity style={[styles.freeBtn, isFree && styles.freeBtnOn]} onPress={() => { setIsFree(v => !v); if (!isFree) setPrice(''); }}>
                <Text style={[styles.freeTxt, isFree && styles.freeTxtOn]}>무료나눔</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.div} />
            <TextInput style={styles.descInput} placeholder={`당근에 올릴 내용이에요.\n(가품 및 판매 금지 물품은 게시 불가해요)`} placeholderTextColor="#BDBDBD" value={desc} onChangeText={setDesc} multiline textAlignVertical="top" />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E5E5E5' },
  hBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  hTitle: { fontSize: 16, fontWeight: '700', color: '#1D1D1D' },
  done: { fontSize: 16, fontWeight: '700', color: '#FF6F0F' },
  photoRow: { paddingHorizontal: 16, paddingVertical: 20, gap: 10 },
  photoAdd: { width: 80, height: 80, borderRadius: 8, borderWidth: 1.5, borderColor: '#E0E0E0', alignItems: 'center', justifyContent: 'center', gap: 4 },
  photoCount: { fontSize: 11, color: '#BDBDBD' },
  photoCountOn: { color: '#FF6F0F', fontWeight: '700' },
  photoItem: { width: 80, height: 80 },
  photoImg: { width: 80, height: 80, borderRadius: 8 },
  mainBadge: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.45)', borderBottomLeftRadius: 8, borderBottomRightRadius: 8, alignItems: 'center', paddingVertical: 3 },
  mainBadgeTxt: { fontSize: 11, fontWeight: '700', color: '#fff' },
  removeBtn: { position: 'absolute', top: -8, right: -8, backgroundColor: '#fff', borderRadius: 10 },
  div: { height: StyleSheet.hairlineWidth, backgroundColor: '#E5E5E5', marginHorizontal: 16 },
  titleInput: { fontSize: 16, color: '#1D1D1D', paddingHorizontal: 16, paddingVertical: 18 },
  priceRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 14, gap: 10 },
  priceInput: { flex: 1, fontSize: 16, color: '#1D1D1D' },
  freeBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1.5, borderColor: '#E0E0E0' },
  freeBtnOn: { borderColor: '#FF6F0F', backgroundColor: '#FFF4EE' },
  freeTxt: { fontSize: 13, fontWeight: '600', color: '#9E9E9E' },
  freeTxtOn: { color: '#FF6F0F' },
  descInput: { fontSize: 15, color: '#1D1D1D', paddingHorizontal: 16, paddingTop: 18, minHeight: 140, lineHeight: 22 },
});
