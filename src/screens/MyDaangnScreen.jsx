import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COL } from '../data/mock';

const MENUS = [
  { group: '나의 거래', items: [{ icon: 'pricetag-outline', label: '판매내역' }, { icon: 'bag-outline', label: '구매내역' }, { icon: 'heart-outline', label: '관심목록' }, { icon: 'location-outline', label: '내 동네 인증' }] },
  { group: '활동', items: [{ icon: 'star-outline', label: '받은 매너 평가' }, { icon: 'chatbubble-outline', label: '받은 거래 후기' }] },
  { group: '설정', items: [{ icon: 'megaphone-outline', label: '공지사항' }, { icon: 'help-circle-outline', label: '자주 묻는 질문' }, { icon: 'settings-outline', label: '설정' }] },
];

const TEMP = 39.2;

export default function MyDaangnScreen() {
  const insets = useSafeAreaInsets();
  const ratio = Math.min(1, Math.max(0, (TEMP - 30) / 30));

  return (
    <ScrollView style={[s.container, { paddingTop: insets.top }]} contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor={COL.bg} />

      <View style={s.header}>
        <Text style={s.headerTitle}>나의 당근</Text>
        <TouchableOpacity style={s.iconBtn}><Ionicons name="settings-outline" size={22} color={COL.ink} /></TouchableOpacity>
      </View>

      {/* 프로필 */}
      <View style={s.profile}>
        <View style={s.avatarBlock}><Text style={{ fontSize: 38 }}>🦁</Text></View>
        <View style={{ flex: 1 }}>
          <Text style={s.nickname}>김이웃</Text>
          <Text style={s.location}>망원동 · 연남동</Text>
          <TouchableOpacity style={s.profileBtn}><Text style={s.profileBtnTxt}>프로필 보기</Text></TouchableOpacity>
        </View>
      </View>

      {/* 매너온도 카드 */}
      <View style={s.tempCard}>
        <View style={s.tempTop}>
          <View>
            <Text style={s.tempLabel}>매너온도</Text>
            <Text style={s.tempSub}>당근마켓 온도</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Text style={s.tempVal}>{TEMP}°C</Text>
            <Text style={{ fontSize: 20 }}>🌡️</Text>
          </View>
        </View>
        <View style={s.barBg}>
          <View style={[s.barFill, { width: `${ratio * 100}%` }]} />
          <View style={[s.barMark, { left: `${((36.5 - 30) / 30) * 100}%` }]} />
        </View>
        <Text style={s.tempMsg}>따뜻한 거래를 하고 있어요 🌱</Text>
      </View>

      <View style={s.gapDiv} />

      {MENUS.map(group => (
        <View key={group.group}>
          <Text style={s.groupLabel}>{group.group}</Text>
          {group.items.map(m => (
            <TouchableOpacity key={m.label} style={s.menuRow} activeOpacity={0.7}>
              <Ionicons name={m.icon} size={22} color={COL.ink2} />
              <Text style={s.menuLabel}>{m.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={COL.ink3} />
            </TouchableOpacity>
          ))}
          <View style={s.gapDiv} />
        </View>
      ))}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: COL.bg },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  headerTitle: { fontSize: 19, fontWeight: '800', color: COL.ink, letterSpacing: -0.5 },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  profile: { flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16 },
  avatarBlock: { width: 64, height: 64, borderRadius: 32, backgroundColor: COL.primarySoft, alignItems: 'center', justifyContent: 'center' },
  nickname: { fontSize: 18, fontWeight: '700', color: COL.ink },
  location: { fontSize: 13, color: COL.ink3, marginTop: 3 },
  profileBtn: { alignSelf: 'flex-start', marginTop: 8, borderWidth: 1.2, borderColor: COL.line, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 5 },
  profileBtnTxt: { fontSize: 13, fontWeight: '600', color: COL.ink2 },
  tempCard: { marginHorizontal: 16, marginBottom: 16, padding: 16, borderRadius: 12, backgroundColor: COL.primarySoft, borderWidth: 1, borderColor: '#FFD4C2', gap: 10 },
  tempTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  tempLabel: { fontSize: 14, fontWeight: '700', color: COL.ink },
  tempSub: { fontSize: 12, color: COL.ink3, marginTop: 2 },
  tempVal: { fontSize: 22, fontWeight: '800', color: COL.primary },
  barBg: { height: 8, backgroundColor: '#FFD4C2', borderRadius: 4, position: 'relative', overflow: 'visible' },
  barFill: { height: '100%', backgroundColor: COL.primary, borderRadius: 4 },
  barMark: { position: 'absolute', top: -3, width: 2, height: 14, backgroundColor: COL.primaryDark, borderRadius: 1 },
  tempMsg: { fontSize: 12, color: COL.primaryDark, fontWeight: '500' },
  gapDiv: { height: 8, backgroundColor: COL.lineSoft },
  groupLabel: { fontSize: 13, fontWeight: '700', color: COL.ink3, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 4 },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 16, gap: 14 },
  menuLabel: { flex: 1, fontSize: 16, color: COL.ink },
});
