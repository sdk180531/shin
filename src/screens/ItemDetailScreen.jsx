import React, { useState } from 'react';
import {
  View, Text, Image, ScrollView, TouchableOpacity,
  StyleSheet, Dimensions, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const { width: W } = Dimensions.get('window');

const SAMPLE_IMGS = [
  'https://picsum.photos/seed/detail1/400/400',
  'https://picsum.photos/seed/detail2/400/400',
  'https://picsum.photos/seed/detail3/400/400',
];

export default function ItemDetailScreen({ route, navigation }) {
  const { item } = route.params;
  const insets = useSafeAreaInsets();
  const [liked, setLiked] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);

  const images = item.image ? [item.image, ...SAMPLE_IMGS.slice(1)] : SAMPLE_IMGS;
  const price = item.isFree ? '무료나눔' : `${item.price.toLocaleString('ko-KR')}원`;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* 오버레이 헤더 */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity style={styles.hBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <View style={styles.hRight}>
          <TouchableOpacity style={styles.hBtn}><Ionicons name="share-outline" size={24} color="#fff" /></TouchableOpacity>
          <TouchableOpacity style={styles.hBtn}><Ionicons name="ellipsis-vertical" size={22} color="#fff" /></TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 + insets.bottom }}>
        {/* 이미지 슬라이더 */}
        <View>
          <ScrollView
            horizontal pagingEnabled showsHorizontalScrollIndicator={false}
            onScroll={e => setImgIdx(Math.round(e.nativeEvent.contentOffset.x / W))}
            scrollEventThrottle={16}
          >
            {images.map((uri, i) => (
              <Image key={i} source={{ uri }} style={{ width: W, height: W }} />
            ))}
          </ScrollView>
          {/* 인디케이터 */}
          <View style={styles.dots}>
            {images.map((_, i) => (
              <View key={i} style={[styles.dot, i === imgIdx && styles.dotOn]} />
            ))}
          </View>
          {/* 카운터 */}
          <View style={styles.counter}>
            <Text style={styles.counterTxt}>{imgIdx + 1}/{images.length}</Text>
          </View>
        </View>

        {/* 판매자 */}
        <TouchableOpacity style={styles.seller}>
          <Image source={{ uri: 'https://picsum.photos/seed/seller/80/80' }} style={styles.avatar} />
          <View style={styles.sellerInfo}>
            <Text style={styles.sellerName}>성수동철수</Text>
            <Text style={styles.sellerLoc}>성동구 성수동</Text>
          </View>
          <View style={styles.tempBadge}>
            <Ionicons name="thermometer-outline" size={14} color="#FF6F0F" />
            <Text style={styles.tempTxt}>36.8°C</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#BDBDBD" />
        </TouchableOpacity>

        <View style={styles.divider} />

        {/* 상품 정보 */}
        <View style={styles.info}>
          {item.isSold && (
            <View style={styles.soldBadge}><Text style={styles.soldBadgeTxt}>거래완료</Text></View>
          )}
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.meta}>디지털기기 · {item.timeAgo} · 조회 128</Text>
          <Text style={styles.desc}>
            {`${item.title} 판매합니다.\n\n상태 매우 좋습니다. 스크래치 없고 정상 작동합니다.\n\n직거래 우선이며 성수역 근처 가능합니다.\n구성품 풀박스 있습니다.`}
          </Text>
        </View>

        <View style={styles.divider} />
        <View style={styles.statRow}>
          <Text style={styles.statTxt}>관심 {item.likes + (liked ? 1 : 0)} · 채팅 {item.chats}</Text>
        </View>
      </ScrollView>

      {/* 하단 바 */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom || 16 }]}>
        <TouchableOpacity onPress={() => setLiked(v => !v)} style={styles.likeBtn}>
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={26} color={liked ? '#FF6F0F' : '#9E9E9E'} />
        </TouchableOpacity>
        <View style={styles.barDiv} />
        <View style={styles.priceWrap}>
          <Text style={styles.barPrice}>{price}</Text>
          {!item.isFree && <Text style={styles.barPriceSub}>가격 제안 불가</Text>}
        </View>
        <TouchableOpacity style={styles.chatBtn}>
          <Text style={styles.chatBtnTxt}>채팅하기</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4 },
  hBtn: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  hRight: { flexDirection: 'row' },
  dots: { position: 'absolute', bottom: 12, alignSelf: 'center', flexDirection: 'row', gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.4)' },
  dotOn: { backgroundColor: '#fff', width: 16 },
  counter: { position: 'absolute', bottom: 12, right: 16, backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 3 },
  counterTxt: { fontSize: 12, color: '#fff', fontWeight: '600' },
  seller: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F5F5F5' },
  sellerInfo: { flex: 1 },
  sellerName: { fontSize: 15, fontWeight: '700', color: '#1D1D1D' },
  sellerLoc: { fontSize: 13, color: '#9E9E9E', marginTop: 2 },
  tempBadge: { flexDirection: 'row', alignItems: 'center', gap: 3, backgroundColor: '#FFF0E6', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 },
  tempTxt: { fontSize: 13, fontWeight: '700', color: '#FF6F0F' },
  divider: { height: 8, backgroundColor: '#F5F5F5' },
  info: { padding: 16, gap: 8 },
  soldBadge: { alignSelf: 'flex-start', backgroundColor: '#9E9E9E', borderRadius: 4, paddingHorizontal: 10, paddingVertical: 4 },
  soldBadgeTxt: { fontSize: 12, fontWeight: '700', color: '#fff' },
  title: { fontSize: 20, fontWeight: '700', color: '#1D1D1D', lineHeight: 28 },
  meta: { fontSize: 13, color: '#9E9E9E' },
  desc: { fontSize: 15, color: '#424242', lineHeight: 24, marginTop: 4 },
  statRow: { padding: 16 },
  statTxt: { fontSize: 13, color: '#BDBDBD' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', paddingTop: 12, paddingHorizontal: 16, borderTopWidth: 1, borderTopColor: '#F0F0F0', gap: 12 },
  likeBtn: { padding: 4 },
  barDiv: { width: 1, height: 28, backgroundColor: '#E5E5E5' },
  priceWrap: { flex: 1 },
  barPrice: { fontSize: 17, fontWeight: '700', color: '#1D1D1D' },
  barPriceSub: { fontSize: 12, color: '#9E9E9E' },
  chatBtn: { backgroundColor: '#FF6F0F', borderRadius: 8, paddingVertical: 12, paddingHorizontal: 24 },
  chatBtnTxt: { fontSize: 15, fontWeight: '700', color: '#fff' },
});
