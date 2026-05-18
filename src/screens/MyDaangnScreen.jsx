import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const MENUS = [
  { group: '나의 거래', items: [{ icon: 'pricetag-outline', label: '판매내역' }, { icon: 'bag-outline', label: '구매내역' }, { icon: 'heart-outline', label: '관심목록' }, { icon: 'location-outline', label: '내 동네 인증' }] },
  { group: '활동', items: [{ icon: 'star-outline', label: '받은 매너 평가' }, { icon: 'chatbubble-outline', label: '받은 거래 후기' }] },
  { group: '설정', items: [{ icon: 'megaphone-outline', label: '공지사항' }, { icon: 'help-circle-outline', label: '자주 묻는 질문' }, { icon: 'settings-outline', label: '설정' }] },
];

const TEMP = 38.2;

export default function MyDaangnScreen() {
  const insets = useSafeAreaInsets();
  const pct = Math.min(((TEMP - 30) / 70) * 100, 100);

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top }]} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>나의 당근</Text>
        <TouchableOpacity style={styles.hBtn}><Ionicons name="settings-outline" size={24} color="#1D1D1D" /></TouchableOpacity>
      </View>

      {/* 프로필 */}
      <View style={styles.profile}>
        <Image source={{ uri: 'https://picsum.photos/seed/me/200/200' }} style={styles.avatar} />
        <View style={styles.profileInfo}>
          <Text style={styles.nickname}>성수동철수</Text>
          <Text style={styles.location}>성동구 성수동 · 왕십리동</Text>
          <TouchableOpacity style={styles.profileBtn}>
            <Text style={styles.profileBtnTxt}>프로필 보기</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 매너온도 */}
      <View style={styles.tempCard}>
        <View style={styles.tempTop}>
          <View>
            <Text style={styles.tempLabel}>매너온도</Text>
            <Text style={styles.tempSub}>당근마켓 온도</Text>
          </View>
          <View style={styles.tempRight}>
            <Text style={styles.tempVal}>{TEMP}°C</Text>
            <Ionicons name="thermometer" size={20} color="#FF6F0F" />
          </View>
        </View>
        <View style={styles.tempBarBg}>
          <View style={[styles.tempBarFill, { width: `${pct}%` }]} />
          <View style={[styles.tempMark, { left: `${((36.5 - 30) / 70) * 100}%` }]} />
        </View>
        <Text style={styles.tempMsg}>따뜻한 거래를 하고 있어요 🌱</Text>
      </View>

      <View style={styles.gapDiv} />

      {/* 메뉴 */}
      {MENUS.map(group => (
        <View key={group.group}>
          <Text style={styles.groupLabel}>{group.group}</Text>
          {group.items.map(m => (
            <TouchableOpacity key={m.label} style={styles.menuRow} activeOpacity={0.7}>
              <Ionicons name={m.icon} size={22} color="#424242" />
              <Text style={styles.menuLabel}>{m.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#BDBDBD" />
            </TouchableOpacity>
          ))}
          <View style={styles.gapDiv} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E5E5E5' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1D1D1D' },
  hBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  profile: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#F5F5F5' },
  profileInfo: { flex: 1, gap: 4 },
  nickname: { fontSize: 18, fontWeight: '700', color: '#1D1D1D' },
  location: { fontSize: 13, color: '#9E9E9E' },
  profileBtn: { alignSelf: 'flex-start', marginTop: 6, borderWidth: 1.2, borderColor: '#E0E0E0', borderRadius: 6, paddingHorizontal: 12, paddingVertical: 5 },
  profileBtnTxt: { fontSize: 13, fontWeight: '600', color: '#424242' },
  tempCard: { marginHorizontal: 16, marginBottom: 16, padding: 16, borderRadius: 12, backgroundColor: '#FFF9F6', borderWidth: 1, borderColor: '#FFE0CC', gap: 10 },
  tempTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  tempLabel: { fontSize: 14, fontWeight: '700', color: '#1D1D1D' },
  tempSub: { fontSize: 12, color: '#9E9E9E', marginTop: 2 },
  tempRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  tempVal: { fontSize: 22, fontWeight: '800', color: '#FF6F0F' },
  tempBarBg: { height: 8, backgroundColor: '#FFE0CC', borderRadius: 4, overflow: 'visible', position: 'relative' },
  tempBarFill: { height: '100%', backgroundColor: '#FF6F0F', borderRadius: 4 },
  tempMark: { position: 'absolute', top: -3, width: 2, height: 14, backgroundColor: '#FF9A5C', borderRadius: 1 },
  tempMsg: { fontSize: 12, color: '#FF6F0F', fontWeight: '500' },
  gapDiv: { height: 8, backgroundColor: '#F5F5F5' },
  groupLabel: { fontSize: 13, fontWeight: '700', color: '#9E9E9E', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4 },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, gap: 14 },
  menuLabel: { flex: 1, fontSize: 16, color: '#1D1D1D' },
});
