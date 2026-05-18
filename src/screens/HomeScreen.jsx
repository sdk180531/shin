import React, { useState, useMemo } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  ScrollView, StyleSheet, StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COL, CATEGORIES, PRODUCTS, timeAgo, won } from '../data/mock';
import RegisterModal from '../components/RegisterModal';

// 이모지 블록 (이미지 대신)
function EmojiBlock({ emoji, bg, size = 108, radius = 12 }) {
  return (
    <View style={{ width: size, height: size, borderRadius: radius, backgroundColor: bg,
      alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: size * 0.42 }}>{emoji}</Text>
    </View>
  );
}

function Header({ insets }) {
  return (
    <View style={[s.header, { paddingTop: insets.top }]}>
      <View style={s.headerInner}>
        <TouchableOpacity style={s.locationBtn}>
          <Text style={s.locationTxt}>망원동</Text>
          <Ionicons name="chevron-down" size={18} color={COL.ink} />
        </TouchableOpacity>
        <View style={s.headerIcons}>
          <TouchableOpacity style={s.iconBtn}><Ionicons name="search-outline" size={22} color={COL.ink} /></TouchableOpacity>
          <TouchableOpacity style={s.iconBtn}><Ionicons name="notifications-outline" size={22} color={COL.ink} /></TouchableOpacity>
          <TouchableOpacity style={s.iconBtn}><Ionicons name="menu-outline" size={22} color={COL.ink} /></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function CategoryBar({ selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}
      contentContainerStyle={s.catRow}>
      {CATEGORIES.map((c, i) => {
        const on = i === selected;
        return (
          <TouchableOpacity key={i} style={[s.chip, on && s.chipOn]} onPress={() => onSelect(i)}>
            <Text style={[s.chipTxt, on && s.chipTxtOn]}>{c}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

function StatusBadge({ status }) {
  if (status === 'sale') return null;
  const map = { reserved: { label: '예약중', bg: '#3B7A57' }, sold: { label: '거래완료', bg: COL.ink2 }, free: { label: '나눔', bg: COL.primary } };
  const cfg = map[status];
  if (!cfg) return null;
  return (
    <View style={{ backgroundColor: cfg.bg, borderRadius: 5, paddingHorizontal: 7, paddingVertical: 3, marginRight: 4 }}>
      <Text style={{ fontSize: 11, fontWeight: '700', color: '#fff' }}>{cfg.label}</Text>
    </View>
  );
}

function ProductRow({ item, onPress, first, liked, onLike }) {
  return (
    <TouchableOpacity style={[s.row, first && s.rowFirst]} onPress={onPress} activeOpacity={0.75}>
      <View>
        <EmojiBlock emoji={item.emoji} bg={item.bg} />
        {item.status !== 'sale' && (
          <View style={s.overlay}>
            <Text style={s.overlayTxt}>
              {item.status === 'reserved' ? '예약중' : item.status === 'sold' ? '거래완료' : ''}
            </Text>
          </View>
        )}
      </View>
      <View style={s.rowInfo}>
        <Text style={s.rowTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={s.rowMeta}>{item.location} · {timeAgo(item.timeAgo)}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <StatusBadge status={item.status} />
          <Text style={s.rowPrice}>{won(item.price)}</Text>
        </View>
        <View style={s.rowBottom}>
          {item.chats > 0 && (
            <View style={s.stat}><Ionicons name="chatbubble-outline" size={13} color={COL.ink3} /><Text style={s.statTxt}>{item.chats}</Text></View>
          )}
          {item.hearts > 0 && (
            <View style={s.stat}><Ionicons name="heart-outline" size={13} color={COL.ink3} /><Text style={s.statTxt}>{item.hearts}</Text></View>
          )}
          <TouchableOpacity onPress={onLike} style={s.likeBtn}>
            <Ionicons name={liked ? 'heart' : 'heart-outline'} size={18} color={liked ? COL.primary : COL.ink3} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [cat, setCat] = useState(0);
  const [liked, setLiked] = useState({});
  const [showModal, setShowModal] = useState(false);

  const items = cat === 0 ? PRODUCTS : PRODUCTS.filter(p => p.status !== 'sold');

  return (
    <View style={[s.container, { backgroundColor: COL.bg }]}>
      <StatusBar barStyle="dark-content" backgroundColor={COL.bg} />
      <Header insets={insets} />
      <FlatList
        data={items}
        keyExtractor={i => i.id}
        ListHeaderComponent={<CategoryBar selected={cat} onSelect={setCat} />}
        renderItem={({ item, index }) => (
          <ProductRow
            item={item}
            first={index === 0}
            liked={!!liked[item.id]}
            onLike={() => setLiked(p => ({ ...p, [item.id]: !p[item.id] }))}
            onPress={() => navigation.navigate('ItemDetail', { item })}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 100 }}
      />
      <TouchableOpacity style={s.fab} onPress={() => setShowModal(true)} activeOpacity={0.85}>
        <Ionicons name="add" size={26} color="#fff" strokeWidth={2.4} />
      </TouchableOpacity>
      <RegisterModal visible={showModal} onClose={() => setShowModal(false)} />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { backgroundColor: COL.bg },
  headerInner: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  locationBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationTxt: { fontSize: 19, fontWeight: '800', color: COL.ink, letterSpacing: -0.5 },
  headerIcons: { flexDirection: 'row', gap: 2 },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  catRow: { paddingVertical: 10, paddingHorizontal: 2, gap: 8 },
  chip: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: 20, backgroundColor: COL.surface, borderWidth: 1, borderColor: COL.line },
  chipOn: { backgroundColor: COL.ink, borderColor: COL.ink },
  chipTxt: { fontSize: 13, fontWeight: '500', color: COL.ink2 },
  chipTxtOn: { color: '#fff', fontWeight: '700' },
  row: { flexDirection: 'row', gap: 14, paddingVertical: 16, borderTopWidth: 1, borderTopColor: COL.lineSoft },
  rowFirst: { borderTopWidth: 0 },
  overlay: { position: 'absolute', inset: 0, borderRadius: 12, backgroundColor: 'rgba(26,20,16,0.5)', alignItems: 'center', justifyContent: 'center' },
  overlayTxt: { color: '#fff', fontSize: 13, fontWeight: '700' },
  rowInfo: { flex: 1, gap: 2 },
  rowTitle: { fontSize: 15, color: COL.ink, lineHeight: 21, fontWeight: '500' },
  rowMeta: { fontSize: 12, color: COL.ink3, marginTop: 2 },
  rowPrice: { fontSize: 16, fontWeight: '800', color: COL.ink, letterSpacing: -0.4 },
  rowBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 10, marginTop: 'auto' },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  statTxt: { fontSize: 12, color: COL.ink3 },
  likeBtn: { padding: 4 },
  fab: {
    position: 'absolute', right: 16, bottom: 16,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COL.primary, alignItems: 'center', justifyContent: 'center',
    shadowColor: COL.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.45, shadowRadius: 16, elevation: 8,
  },
});
