import React, { useState, useMemo } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COMMUNITY_CATEGORIES, POSTS } from '../data/mock';

function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const catLabel = COMMUNITY_CATEGORIES.find(c => c.id === post.category)?.label ?? '';
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.75}>
      <View style={styles.cardMain}>
        <View style={styles.cardLeft}>
          <View style={styles.badge}><Text style={styles.badgeTxt}>{catLabel}</Text></View>
          <Text style={styles.cardTitle} numberOfLines={2}>{post.title}</Text>
          <Text style={styles.cardPreview} numberOfLines={2}>{post.preview}</Text>
          <Text style={styles.cardMeta}>{post.location} · {post.timeAgo}</Text>
          <View style={styles.cardStats}>
            <TouchableOpacity style={styles.stat} onPress={() => setLiked(v => !v)}>
              <Ionicons name={liked ? 'heart' : 'heart-outline'} size={13} color={liked ? '#FF6F0F' : '#9E9E9E'} />
              <Text style={styles.statTxt}>{post.likes + (liked ? 1 : 0)}</Text>
            </TouchableOpacity>
            <View style={styles.stat}>
              <Ionicons name="chatbubble-outline" size={13} color="#9E9E9E" />
              <Text style={styles.statTxt}>{post.comments}</Text>
            </View>
          </View>
        </View>
        {post.image && <Image source={{ uri: post.image }} style={styles.thumb} />}
      </View>
    </TouchableOpacity>
  );
}

export default function CommunityScreen() {
  const insets = useSafeAreaInsets();
  const [cat, setCat] = useState('all');
  const posts = useMemo(() => cat === 'all' ? POSTS : POSTS.filter(p => p.category === cat), [cat]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>동네생활</Text>
        <TouchableOpacity style={styles.hBtn}><Ionicons name="search-outline" size={24} color="#1D1D1D" /></TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
        {COMMUNITY_CATEGORIES.map(c => (
          <TouchableOpacity key={c.id} style={[styles.chip, cat === c.id && styles.chipOn]} onPress={() => setCat(c.id)}>
            <Text style={[styles.chipTxt, cat === c.id && styles.chipTxtOn]}>{c.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={styles.divider} />
      <FlatList
        data={posts}
        keyExtractor={p => p.id}
        renderItem={({ item, index }) => (
          <>
            <PostCard post={item} />
            {index < posts.length - 1 && <View style={styles.divider} />}
          </>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="newspaper-outline" size={48} color="#E0E0E0" />
            <Text style={styles.emptyTxt}>게시글이 없어요</Text>
          </View>
        }
      />
      <TouchableOpacity style={styles.fab}>
        <Ionicons name="pencil" size={18} color="#fff" />
        <Text style={styles.fabTxt}>글쓰기</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E5E5E5' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#1D1D1D' },
  hBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  catRow: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1.2, borderColor: '#E0E0E0' },
  chipOn: { borderColor: '#FF6F0F', backgroundColor: '#FFF4EE' },
  chipTxt: { fontSize: 13, color: '#757575', fontWeight: '500' },
  chipTxtOn: { color: '#FF6F0F', fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#F5F5F5' },
  card: { padding: 16 },
  cardMain: { flexDirection: 'row', gap: 12 },
  cardLeft: { flex: 1, gap: 4 },
  badge: { alignSelf: 'flex-start', backgroundColor: '#F5F5F5', borderRadius: 4, paddingHorizontal: 8, paddingVertical: 3 },
  badgeTxt: { fontSize: 11, fontWeight: '600', color: '#757575' },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#1D1D1D', lineHeight: 21 },
  cardPreview: { fontSize: 14, color: '#757575', lineHeight: 20 },
  cardMeta: { fontSize: 12, color: '#BDBDBD', marginTop: 2 },
  cardStats: { flexDirection: 'row', gap: 10, marginTop: 4 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  statTxt: { fontSize: 12, color: '#9E9E9E' },
  thumb: { width: 80, height: 80, borderRadius: 8, backgroundColor: '#F5F5F5' },
  empty: { alignItems: 'center', paddingTop: 80, gap: 12 },
  emptyTxt: { fontSize: 15, color: '#BDBDBD' },
  fab: { position: 'absolute', bottom: 16, right: 16, flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FF6F0F', paddingVertical: 12, paddingHorizontal: 18, borderRadius: 28, elevation: 6, shadowColor: '#FF6F0F', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8 },
  fabTxt: { fontSize: 15, fontWeight: '700', color: '#fff' },
});
