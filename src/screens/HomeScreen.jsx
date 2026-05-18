import React, { useState, useMemo } from 'react';
import {
  View, Text, FlatList, Image, TouchableOpacity,
  ScrollView, StyleSheet, StatusBar, Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORIES, ITEMS } from '../data/mock';
import RegisterModal from '../components/RegisterModal';

const { width: W } = Dimensions.get('window');

function Header() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[hs.wrapper, { paddingTop: insets.top }]}>
      <View style={hs.inner}>
        <TouchableOpacity style={hs.locationBtn}>
          <Text style={hs.location}>성수동</Text>
          <Ionicons name="chevron-down" size={18} color="#1D1D1D" />
        </TouchableOpacity>
        <View style={hs.icons}>
          <TouchableOpacity style={hs.icon}><Ionicons name="search-outline" size={24} color="#1D1D1D" /></TouchableOpacity>
          <TouchableOpacity style={hs.icon}><Ionicons name="notifications-outline" size={24} color="#1D1D1D" /></TouchableOpacity>
          <TouchableOpacity style={hs.icon}><Ionicons name="menu-outline" size={24} color="#1D1D1D" /></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const hs = StyleSheet.create({
  wrapper: { backgroundColor: '#fff', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E5E5E5' },
  inner: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  locationBtn: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  location: { fontSize: 17, fontWeight: '700', color: '#1D1D1D' },
  icons: { flexDirection: 'row', gap: 2 },
  icon: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
});

function CategoryBar({ selected, onSelect }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={cs.row}>
      {CATEGORIES.map(c => (
        <TouchableOpacity
          key={c.id}
          style={[cs.chip, selected === c.id && cs.chipOn]}
          onPress={() => onSelect(c.id)}
        >
          <Text style={[cs.label, selected === c.id && cs.labelOn]}>{c.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const cs = StyleSheet.create({
  row: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1.2, borderColor: '#E0E0E0' },
  chipOn: { borderColor: '#FF6F0F', backgroundColor: '#FFF4EE' },
  label: { fontSize: 13, fontWeight: '500', color: '#757575' },
  labelOn: { color: '#FF6F0F', fontWeight: '700' },
});

function ItemCard({ item, onPress }) {
  const price = item.isFree ? '무료나눔' : `${item.price.toLocaleString('ko-KR')}원`;
  return (
    <TouchableOpacity style={ic.card} onPress={onPress} activeOpacity={0.75}>
      <View>
        <Image source={{ uri: item.image }} style={ic.img} />
        {item.isSold && (
          <View style={ic.sold}><Text style={ic.soldTxt}>거래완료</Text></View>
        )}
      </View>
      <View style={ic.info}>
        <Text style={ic.title} numberOfLines={2}>{item.title}</Text>
        <Text style={ic.meta}>{item.location} · {item.timeAgo}</Text>
        <Text style={[ic.price, item.isFree && ic.freePrice]}>{price}</Text>
        <View style={ic.stats}>
          {item.chats > 0 && <View style={ic.stat}><Ionicons name="chatbubble-outline" size={12} color="#9E9E9E" /><Text style={ic.statTxt}>{item.chats}</Text></View>}
          {item.likes > 0 && <View style={ic.stat}><Ionicons name="heart-outline" size={12} color="#9E9E9E" /><Text style={ic.statTxt}>{item.likes}</Text></View>}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const ic = StyleSheet.create({
  card: { flexDirection: 'row', padding: 16, gap: 14 },
  img: { width: 110, height: 110, borderRadius: 10, backgroundColor: '#F5F5F5' },
  sold: { position: 'absolute', inset: 0, borderRadius: 10, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center' },
  soldTxt: { color: '#fff', fontSize: 13, fontWeight: '700' },
  info: { flex: 1, gap: 3 },
  title: { fontSize: 15, fontWeight: '500', color: '#1D1D1D', lineHeight: 21 },
  meta: { fontSize: 13, color: '#9E9E9E' },
  price: { fontSize: 15, fontWeight: '700', color: '#1D1D1D', marginTop: 4 },
  freePrice: { color: '#FF6F0F' },
  stats: { flexDirection: 'row', gap: 8, justifyContent: 'flex-end', marginTop: 4 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  statTxt: { fontSize: 12, color: '#9E9E9E' },
});

export default function HomeScreen({ navigation }) {
  const [category, setCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);

  const items = useMemo(() =>
    category === 'all' ? ITEMS : ITEMS.filter(i => i.category === category),
    [category]
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Header />
      <FlatList
        data={items}
        keyExtractor={i => i.id}
        ListHeaderComponent={<CategoryBar selected={category} onSelect={setCategory} />}
        renderItem={({ item, index }) => (
          <>
            <ItemCard item={item} onPress={() => navigation.navigate('ItemDetail', { item })} />
            {index < items.length - 1 && <View style={styles.divider} />}
          </>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={48} color="#E0E0E0" />
            <Text style={styles.emptyTxt}>해당 카테고리 물건이 없어요</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
      <TouchableOpacity style={styles.fab} onPress={() => setShowModal(true)}>
        <Ionicons name="pencil" size={18} color="#fff" />
        <Text style={styles.fabTxt}>글쓰기</Text>
      </TouchableOpacity>
      <RegisterModal visible={showModal} onClose={() => setShowModal(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  divider: { height: 1, backgroundColor: '#F5F5F5', marginHorizontal: 16 },
  empty: { alignItems: 'center', paddingTop: 80, gap: 12 },
  emptyTxt: { fontSize: 15, color: '#BDBDBD' },
  fab: {
    position: 'absolute', bottom: 16, right: 16,
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#FF6F0F', paddingVertical: 12, paddingHorizontal: 18,
    borderRadius: 28, elevation: 6,
    shadowColor: '#FF6F0F', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8,
  },
  fabTxt: { fontSize: 15, fontWeight: '700', color: '#fff' },
});
