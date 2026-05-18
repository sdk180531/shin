import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COL, COMMUNITY_CATEGORIES, POSTS, timeAgo } from '../data/mock';

function PostCard({ post, first, liked, onLike }) {
  return (
    <View style={[s.card, first && s.cardFirst]}>
      <View style={s.cardMeta}>
        <View style={s.catBadge}><Text style={s.catBadgeTxt}>{post.cat}</Text></View>
        <Text style={s.metaAuthor}>{post.author}</Text>
        <Text style={s.metaTime}>· {timeAgo(post.timeAgo)}</Text>
      </View>
      <View style={s.cardBody}>
        <View style={{ flex: 1 }}>
          <Text style={s.cardTitle}>{post.title}</Text>
          <Text style={s.cardPreview} numberOfLines={2}>{post.body}</Text>
        </View>
        <View style={[s.emojiBlock, { backgroundColor: post.bg }]}>
          <Text style={{ fontSize: 32 }}>{post.emoji}</Text>
        </View>
      </View>
      <View style={s.cardFooter}>
        <TouchableOpacity style={s.stat} onPress={onLike}>
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={14} color={liked ? COL.primary : COL.ink3} />
          <Text style={[s.statTxt, liked && { color: COL.primary }]}>{post.likes + (liked ? 1 : 0)}</Text>
        </TouchableOpacity>
        <View style={s.stat}>
          <Ionicons name="chatbubble-outline" size={14} color={COL.ink3} />
          <Text style={s.statTxt}>{post.comments}</Text>
        </View>
        <Text style={[s.statTxt, { marginLeft: 'auto' }]}>망원동</Text>
      </View>
    </View>
  );
}

export default function CommunityScreen() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState(0);
  const [feed, setFeed] = useState(0);
  const [likes, setLikes] = useState({});

  const posts = tab === 0 ? POSTS : POSTS.filter(p => p.cat === COMMUNITY_CATEGORIES[tab]);

  return (
    <View style={[s.container, { paddingTop: insets.top, backgroundColor: COL.bg }]}>
      <StatusBar barStyle="dark-content" backgroundColor={COL.bg} />

      {/* 헤더 */}
      <View style={s.header}>
        <TouchableOpacity style={s.locationBtn}>
          <Text style={s.locationTxt}>망원동</Text>
          <Ionicons name="chevron-down" size={18} color={COL.ink} />
        </TouchableOpacity>
        <View style={{ flexDirection: 'row', gap: 2 }}>
          <TouchableOpacity style={s.iconBtn}><Ionicons name="search-outline" size={22} color={COL.ink} /></TouchableOpacity>
          <TouchableOpacity style={s.iconBtn}><Ionicons name="notifications-outline" size={22} color={COL.ink} /></TouchableOpacity>
        </View>
      </View>

      {/* 카테고리 탭 (underline style) */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.tabRow}>
        {COMMUNITY_CATEGORIES.map((c, i) => {
          const on = i === tab;
          return (
            <TouchableOpacity key={i} style={s.tabItem} onPress={() => setTab(i)}>
              <Text style={[s.tabTxt, on && s.tabTxtOn]}>{c}</Text>
              {on && <View style={s.tabIndicator} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      <View style={{ height: 1, backgroundColor: COL.lineSoft }} />

      {/* 피드 전환 */}
      <View style={s.feedSwitch}>
        <View style={{ flexDirection: 'row', gap: 4 }}>
          {['추천', '최신'].map((label, i) => {
            const on = i === feed;
            return (
              <TouchableOpacity key={i} style={[s.feedBtn, on && s.feedBtnOn]} onPress={() => setFeed(i)}>
                <Text style={[s.feedBtnTxt, on && s.feedBtnTxtOn]}>{label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="options-outline" size={14} color={COL.ink2} />
          <Text style={{ fontSize: 12.5, color: COL.ink2 }}>필터</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={p => p.id}
        renderItem={({ item, index }) => (
          <PostCard
            post={item}
            first={index === 0}
            liked={!!likes[item.id]}
            onLike={() => setLikes(prev => ({ ...prev, [item.id]: !prev[item.id] }))}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={<View style={s.empty}><Text style={{ fontSize: 36 }}>📭</Text><Text style={s.emptyTxt}>게시글이 없어요</Text></View>}
      />

      {/* FAB */}
      <TouchableOpacity style={s.fab}>
        <Ionicons name="add" size={26} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16 },
  locationBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  locationTxt: { fontSize: 19, fontWeight: '800', color: COL.ink, letterSpacing: -0.5 },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  tabRow: { paddingHorizontal: 12, paddingBottom: 0 },
  tabItem: { paddingHorizontal: 8, paddingVertical: 10, position: 'relative' },
  tabTxt: { fontSize: 14, fontWeight: '500', color: COL.ink3 },
  tabTxtOn: { color: COL.ink, fontWeight: '700' },
  tabIndicator: { position: 'absolute', bottom: 0, left: 8, right: 8, height: 2.5, backgroundColor: COL.ink, borderRadius: 2 },
  feedSwitch: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 10 },
  feedBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
  feedBtnOn: { backgroundColor: COL.primarySoft },
  feedBtnTxt: { fontSize: 13, fontWeight: '500', color: COL.ink2 },
  feedBtnTxtOn: { color: COL.primaryDark, fontWeight: '700' },
  card: { padding: 16, borderTopWidth: 1, borderTopColor: COL.lineSoft },
  cardFirst: { borderTopWidth: 0 },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 10 },
  catBadge: { backgroundColor: COL.primarySoft, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2 },
  catBadgeTxt: { fontSize: 11, fontWeight: '700', color: COL.primaryDark },
  metaAuthor: { fontSize: 12, color: COL.ink3 },
  metaTime: { fontSize: 12, color: COL.ink3 },
  cardBody: { flexDirection: 'row', gap: 12 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COL.ink, lineHeight: 21, letterSpacing: -0.3 },
  cardPreview: { fontSize: 13.5, color: COL.ink2, lineHeight: 20, marginTop: 6 },
  emojiBlock: { width: 70, height: 70, borderRadius: 8, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 12 },
  stat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statTxt: { fontSize: 12.5, color: COL.ink3 },
  empty: { alignItems: 'center', paddingTop: 80, gap: 12 },
  emptyTxt: { fontSize: 15, color: COL.ink3 },
  fab: { position: 'absolute', right: 16, bottom: 16, width: 56, height: 56, borderRadius: 28, backgroundColor: COL.primary, alignItems: 'center', justifyContent: 'center', shadowColor: COL.primary, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.45, shadowRadius: 16, elevation: 8 },
});
