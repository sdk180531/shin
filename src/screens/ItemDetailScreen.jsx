import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COL, PRODUCTS, timeAgo, won } from '../data/mock';

const { width: W } = Dimensions.get('window');

function EmojiBlock({ emoji, bg, size, radius = 12, fontSize }) {
  return (
    <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: fontSize || size * 0.45 }}>{emoji}</Text>
    </View>
  );
}

function MannerBar({ temp }) {
  const ratio = Math.min(1, Math.max(0, (temp - 30) / 30));
  return (
    <View style={{ alignItems: 'flex-end', minWidth: 90 }}>
      <Text style={{ fontSize: 14, fontWeight: '700', color: COL.primary, letterSpacing: -0.3 }}>{temp.toFixed(1)}°C</Text>
      <View style={{ marginTop: 3, height: 4, width: 80, backgroundColor: COL.line, borderRadius: 2, overflow: 'hidden' }}>
        <View style={{ width: `${ratio * 100}%`, height: '100%', backgroundColor: COL.primary, borderRadius: 2 }} />
      </View>
      <Text style={{ fontSize: 10, color: COL.ink3, marginTop: 3 }}>매너온도</Text>
    </View>
  );
}

export default function ItemDetailScreen({ route, navigation }) {
  const { item } = route.params;
  const insets = useSafeAreaInsets();
  const [liked, setLiked] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const headerOpaque = scrollY > 280;

  const similar = PRODUCTS.filter(p => p.id !== item.id).slice(0, 4);

  return (
    <View style={[s.container, { backgroundColor: COL.surface }]}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* 플로팅 헤더 */}
      <View style={[s.header, { paddingTop: insets.top, backgroundColor: headerOpaque ? COL.surface : 'transparent', borderBottomWidth: headerOpaque ? 1 : 0, borderBottomColor: COL.line }]}>
        <TouchableOpacity style={[s.hCircleBtn, { backgroundColor: headerOpaque ? 'transparent' : 'rgba(255,255,255,0.85)' }]} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color={COL.ink} />
        </TouchableOpacity>
        <Text style={[s.hTitle, { opacity: headerOpaque ? 1 : 0 }]} numberOfLines={1}>{item.title}</Text>
        <View style={{ flexDirection: 'row' }}>
          <TouchableOpacity style={[s.hCircleBtn, { backgroundColor: headerOpaque ? 'transparent' : 'rgba(255,255,255,0.85)' }]}>
            <Ionicons name="share-outline" size={22} color={COL.ink} />
          </TouchableOpacity>
          <TouchableOpacity style={[s.hCircleBtn, { backgroundColor: headerOpaque ? 'transparent' : 'rgba(255,255,255,0.85)' }]}>
            <Ionicons name="ellipsis-horizontal" size={22} color={COL.ink} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={e => setScrollY(e.nativeEvent.contentOffset.y)}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingBottom: 90 + insets.bottom }}
      >
        {/* 히어로 이모지 영역 */}
        <View style={[s.hero, { backgroundColor: item.bg }]}>
          <Text style={s.heroEmoji}>{item.emoji}</Text>
          <View style={s.heroCounter}><Text style={s.heroCounterTxt}>1 / 5</Text></View>
        </View>

        {/* 판매자 */}
        <View style={s.sellerRow}>
          <EmojiBlock emoji={item.sellerEmoji} bg={COL.primarySoft} size={42} radius={21} />
          <View style={{ flex: 1 }}>
            <Text style={s.sellerName}>{item.seller}</Text>
            <Text style={s.sellerLoc}>{item.location}</Text>
          </View>
          <MannerBar temp={item.mannerTemp} />
        </View>

        <View style={s.divH} />

        {/* 상품 정보 */}
        <View style={s.infoSection}>
          <Text style={s.infoTitle}>{item.title}</Text>
          <Text style={s.infoMeta}>디지털 · {timeAgo(item.timeAgo)}</Text>
          <Text style={s.infoDesc}>{item.desc}</Text>
          <View style={s.infoStats}>
            <Text style={s.infoStatTxt}>채팅 {item.chats}</Text>
            <Text style={s.infoStatTxt}>관심 {item.hearts}</Text>
            <Text style={s.infoStatTxt}>조회 {item.views}</Text>
          </View>
        </View>

        {/* 안전거래 팁 */}
        <View style={s.safetyTip}>
          <Ionicons name="flame-outline" size={15} color={COL.primaryDark} />
          <Text style={s.safetyTxt}>안전한 거래를 위해 직거래를 권장해요</Text>
        </View>

        {/* 이런 물건은 어때요 */}
        <View style={s.similarSection}>
          <Text style={s.similarTitle}>이런 물건은 어때요?</Text>
          <View style={s.similarGrid}>
            {similar.map(p => (
              <TouchableOpacity key={p.id} style={s.similarItem} onPress={() => navigation.replace('ItemDetail', { item: p })}>
                <View style={[s.similarImg, { backgroundColor: p.bg }]}>
                  <Text style={{ fontSize: 40 }}>{p.emoji}</Text>
                </View>
                <Text style={s.similarName} numberOfLines={1}>{p.title}</Text>
                <Text style={s.similarPrice}>{won(p.price)}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* 하단 액션 바 */}
      <View style={[s.bottomBar, { paddingBottom: insets.bottom || 16, borderTopColor: COL.line }]}>
        <TouchableOpacity onPress={() => setLiked(v => !v)} style={[s.likeBtn, { borderRightColor: COL.line }]}>
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={26} color={liked ? COL.primary : COL.ink2} />
        </TouchableOpacity>
        <Text style={s.barPrice}>{won(item.price)}</Text>
        <TouchableOpacity style={s.chatBtn} onPress={() => navigation.navigate('ChatTab')}>
          <Text style={s.chatBtnTxt}>채팅하기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4, paddingBottom: 4 },
  hCircleBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  hTitle: { flex: 1, fontSize: 16, fontWeight: '700', color: COL.ink, textAlign: 'center', letterSpacing: -0.3 },
  hero: { width: W, height: W * 0.92, alignItems: 'center', justifyContent: 'center' },
  heroEmoji: { fontSize: 140, lineHeight: 160 },
  heroCounter: { position: 'absolute', bottom: 14, right: 14, backgroundColor: 'rgba(26,20,16,0.45)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  heroCounterTxt: { fontSize: 12, fontWeight: '600', color: '#fff', letterSpacing: -0.2 },
  sellerRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12, borderBottomWidth: 1, borderBottomColor: COL.line },
  sellerName: { fontSize: 15, fontWeight: '700', color: COL.ink },
  sellerLoc: { fontSize: 12, color: COL.ink3, marginTop: 2 },
  divH: { height: 8, backgroundColor: COL.lineSoft },
  infoSection: { padding: 16, gap: 6 },
  infoTitle: { fontSize: 21, fontWeight: '700', color: COL.ink, lineHeight: 28, letterSpacing: -0.5 },
  infoMeta: { fontSize: 12, color: COL.ink3 },
  infoDesc: { fontSize: 15, color: COL.ink, lineHeight: 24, marginTop: 8 },
  infoStats: { flexDirection: 'row', gap: 14, marginTop: 12 },
  infoStatTxt: { fontSize: 13, color: COL.ink3 },
  safetyTip: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 16, marginBottom: 20, padding: 12, backgroundColor: COL.primarySoft, borderRadius: 10 },
  safetyTxt: { fontSize: 12.5, color: COL.primaryDark, fontWeight: '600' },
  similarSection: { borderTopWidth: 8, borderTopColor: COL.lineSoft, padding: 20 },
  similarTitle: { fontSize: 15, fontWeight: '700', color: COL.ink, marginBottom: 14 },
  similarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  similarItem: { width: (W - 52) / 2 },
  similarImg: { width: '100%', aspectRatio: 1, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  similarName: { fontSize: 13, color: COL.ink, marginTop: 8, lineHeight: 18 },
  similarPrice: { fontSize: 14, fontWeight: '800', color: COL.ink, letterSpacing: -0.3, marginTop: 2 },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', backgroundColor: COL.surface, paddingTop: 12, paddingHorizontal: 16, borderTopWidth: 1, gap: 12 },
  likeBtn: { paddingRight: 14, paddingVertical: 4, borderRightWidth: 1 },
  barPrice: { flex: 1, fontSize: 17, fontWeight: '800', color: COL.ink, letterSpacing: -0.4 },
  chatBtn: { backgroundColor: COL.primary, borderRadius: 8, paddingVertical: 12, paddingHorizontal: 22, shadowColor: COL.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  chatBtnTxt: { fontSize: 15, fontWeight: '700', color: '#fff', letterSpacing: -0.3 },
});
