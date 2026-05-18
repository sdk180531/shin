export const COL = {
  primary: '#FF7A55',
  primaryDark: '#E5613D',
  primarySoft: '#FFEDE5',
  bg: '#FFFCFA',
  surface: '#FFFFFF',
  ink: '#1A1410',
  ink2: '#5A4A42',
  ink3: '#9A8E87',
  line: '#F1ECE8',
  lineSoft: '#F8F5F2',
  badgeRed: '#FF4D4F',
  good: '#3FB976',
};

export const CATEGORIES = ['전체','디지털','가구/인테리어','패션잡화','유아동','뷰티/미용','스포츠','식물','도서','취미/게임'];

export const PRODUCTS = [
  { id:'p1', emoji:'🪑', bg:'#FFD8C8', title:'북유럽 원목 의자', location:'망원동', timeAgo:12, price:45000, hearts:8, chats:3, views:124, status:'sale', seller:'동네친구', sellerEmoji:'🦊', mannerTemp:39.2, desc:'이사가서 정리하는 의자입니다. 사용감 거의 없어요. 직접 보러오시면 좋아요!' },
  { id:'p2', emoji:'👟', bg:'#C8E6C9', title:'나이키 운동화 270mm', location:'연남동', timeAgo:38, price:35000, hearts:14, chats:5, views:287, status:'sale', seller:'런닝맨', sellerEmoji:'🐯', mannerTemp:41.5, desc:'두 번 신고 사이즈가 안 맞아 판매해요. 상태 좋습니다.' },
  { id:'p3', emoji:'📱', bg:'#FFE0B2', title:'아이패드 미니 6세대', location:'망원동', timeAgo:90, price:380000, hearts:32, chats:11, views:692, status:'reserved', seller:'책읽는곰', sellerEmoji:'🐻', mannerTemp:44.0, desc:'풀박스 + 케이스 포함. 스크래치 거의 없습니다. 충전기 미사용.' },
  { id:'p4', emoji:'🪴', bg:'#DCEDC8', title:'몬스테라 알보 화분', location:'합정동', timeAgo:180, price:80000, hearts:21, chats:4, views:410, status:'sale', seller:'플랜트팜', sellerEmoji:'🌿', mannerTemp:42.1, desc:'잘 자라고 있어요. 새 잎 무늬 예쁩니다.' },
  { id:'p5', emoji:'🧸', bg:'#FFCDD2', title:'곰돌이 인형 (새상품)', location:'서교동', timeAgo:240, price:0, hearts:6, chats:2, views:89, status:'free', seller:'나눔러', sellerEmoji:'🐰', mannerTemp:38.5, desc:'아이가 안 갖고 놀아서 무료로 나눔해요. 직거래만!' },
  { id:'p6', emoji:'☕', bg:'#D7CCC8', title:'에스프레소 머신 브레빌', location:'망원동', timeAgo:1500, price:290000, hearts:41, chats:9, views:1024, status:'sale', seller:'카페매니아', sellerEmoji:'☕', mannerTemp:45.2, desc:'2년 사용. 청소 잘 했고 작동 완벽합니다.' },
  { id:'p7', emoji:'🚲', bg:'#B3E5FC', title:'미니벨로 자전거', location:'연남동', timeAgo:2880, price:120000, hearts:18, chats:6, views:540, status:'sale', seller:'바이커', sellerEmoji:'🚴', mannerTemp:40.0, desc:'도시 이동용으로 좋아요. 변속 잘 됩니다.' },
  { id:'p8', emoji:'💄', bg:'#F8BBD0', title:'디올 립스틱 999 (새것)', location:'서교동', timeAgo:4320, price:32000, hearts:11, chats:3, views:198, status:'sale', seller:'뷰티러버', sellerEmoji:'💖', mannerTemp:39.8, desc:'선물받았는데 색이 안 맞아요. 새 제품입니다.' },
];

export const COMMUNITY_CATEGORIES = ['전체','동네질문','동네소식','같이해요','동네분실센터','해주세요'];

export const POSTS = [
  { id:'po1', emoji:'🐶', bg:'#FFD8C8', cat:'동네질문', author:'망원댕댕이', title:'망원시장 근처 24시간 동물병원 아시는 분?', body:'강아지가 자꾸 기침을 해서요. 추천해주세요 🥺', timeAgo:8, comments:23, likes:14 },
  { id:'po2', emoji:'🥖', bg:'#FFE0B2', cat:'동네소식', author:'빵순이', title:'망원역 1번 출구 새 빵집 오픈했어요!', body:'소금빵이 진짜 맛있어요. 오픈 기념 1+1 한대요.', timeAgo:35, comments:47, likes:89 },
  { id:'po3', emoji:'🎾', bg:'#DCEDC8', cat:'같이해요', author:'주말테니스', title:'주말 아침 테니스 같이 치실 분 구해요', body:'토요일 7-9시 망원한강공원에서 함께해요. 초보 환영!', timeAgo:180, comments:12, likes:28 },
  { id:'po4', emoji:'🔑', bg:'#B3E5FC', cat:'동네분실센터', author:'잃어버린열쇠', title:'망원초 근처에서 빨간 키링 보신 분?', body:'오늘 오후에 잃어버렸어요. 보시면 연락 부탁드려요.', timeAgo:240, comments:5, likes:3 },
  { id:'po5', emoji:'🌸', bg:'#F8BBD0', cat:'동네소식', author:'봄꽃놀이', title:'망원유수지에 벚꽃 만개했어요!', body:'오늘 산책 다녀왔는데 정말 예뻐요. 사진 첨부합니다 🌸', timeAgo:720, comments:34, likes:156 },
];

export const CHATS = [
  { id:'c1', name:'동네친구', emoji:'🦊', bg:'#FFD8C8', lastMsg:'내일 오후 2시에 만나요!', timeAgo:5, unread:2, online:true, item:{ title:'북유럽 원목 의자', price:45000, emoji:'🪑', bg:'#FFD8C8' } },
  { id:'c2', name:'책읽는곰', emoji:'🐻', bg:'#FFE0B2', lastMsg:'아이패드 케이스 색상은 뭔가요?', timeAgo:32, unread:1, online:false, item:{ title:'아이패드 미니 6세대', price:380000, emoji:'📱', bg:'#FFE0B2' } },
  { id:'c3', name:'런닝맨', emoji:'🐯', bg:'#C8E6C9', lastMsg:'네 가능합니다 :)', timeAgo:120, unread:0, online:true, item:{ title:'나이키 운동화 270mm', price:35000, emoji:'👟', bg:'#C8E6C9' } },
  { id:'c4', name:'카페매니아', emoji:'☕', bg:'#D7CCC8', lastMsg:'사진 한 장만 더 보내드릴게요', timeAgo:1440, unread:0, online:false, item:{ title:'에스프레소 머신 브레빌', price:290000, emoji:'☕', bg:'#D7CCC8' } },
  { id:'c5', name:'플랜트팜', emoji:'🌿', bg:'#DCEDC8', lastMsg:'거래 잘 부탁드려요!', timeAgo:2880, unread:0, online:false, item:{ title:'몬스테라 알보 화분', price:80000, emoji:'🪴', bg:'#DCEDC8' } },
];

export const MESSAGES = {
  c1:[
    { from:'them', text:'안녕하세요! 의자 아직 판매 중인가요?', t:1430 },
    { from:'me',   text:'네 판매 중이에요!', t:1428 },
    { from:'them', text:'내일 오후 2시에 만나요!', t:5 },
  ],
};

export function timeAgo(m) {
  if (m < 60) return `${m}분 전`;
  if (m < 1440) return `${Math.floor(m/60)}시간 전`;
  return `${Math.floor(m/1440)}일 전`;
}

export function won(n) {
  if (n === 0) return '나눔';
  return n.toLocaleString('ko-KR') + '원';
}
