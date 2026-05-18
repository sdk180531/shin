export const CATEGORIES = [
  { id: 'all', label: '전체' },
  { id: 'digital', label: '디지털기기' },
  { id: 'appliance', label: '생활가전' },
  { id: 'furniture', label: '가구/인테리어' },
  { id: 'sports', label: '스포츠/레저' },
  { id: 'women', label: '여성의류' },
  { id: 'men', label: '남성의류' },
  { id: 'game', label: '게임/취미' },
  { id: 'beauty', label: '뷰티/미용' },
  { id: 'book', label: '도서/음반' },
  { id: 'plant', label: '식물' },
  { id: 'etc', label: '기타' },
];

export const ITEMS = [
  { id: '1', title: '애플 맥북 프로 M3 14인치 실버', category: 'digital', location: '성수동', timeAgo: '5분 전', price: 2200000, image: 'https://picsum.photos/seed/mac/300/300', likes: 12, chats: 3, isSold: false },
  { id: '2', title: '이케아 KALLAX 책장 4x4 화이트', category: 'furniture', location: '금호동', timeAgo: '23분 전', price: 45000, image: 'https://picsum.photos/seed/kallax/300/300', likes: 5, chats: 1, isSold: false },
  { id: '3', title: '나이키 에어포스1 270mm 새상품', category: 'men', location: '왕십리동', timeAgo: '1시간 전', price: 85000, image: 'https://picsum.photos/seed/af1/300/300', likes: 31, chats: 8, isSold: false },
  { id: '4', title: '다이슨 V15 디텍트 무선청소기', category: 'appliance', location: '행당동', timeAgo: '2시간 전', price: 320000, image: 'https://picsum.photos/seed/dyson/300/300', likes: 18, chats: 4, isSold: true },
  { id: '5', title: '닌텐도 스위치 모동숲 에디션', category: 'game', location: '옥수동', timeAgo: '3시간 전', price: 280000, image: 'https://picsum.photos/seed/switch/300/300', likes: 9, chats: 2, isSold: false },
  { id: '6', title: '코베아 4인용 캠핑 텐트 (2회 사용)', category: 'sports', location: '하왕십리동', timeAgo: '4시간 전', price: 150000, image: 'https://picsum.photos/seed/tent/300/300', likes: 7, chats: 0, isSold: false },
  { id: '7', title: '무인양품 오크 원목 책상 140cm', category: 'furniture', location: '마장동', timeAgo: '5시간 전', price: 0, isFree: true, image: 'https://picsum.photos/seed/desk/300/300', likes: 22, chats: 11, isSold: false },
  { id: '8', title: 'LG 울트라기어 27인치 QHD 게이밍 모니터', category: 'digital', location: '응봉동', timeAgo: '어제', price: 180000, image: 'https://picsum.photos/seed/monitor/300/300', likes: 14, chats: 5, isSold: false },
  { id: '9', title: '스탠리 퀜처 40oz 텀블러 (정품)', category: 'etc', location: '성수동', timeAgo: '어제', price: 42000, image: 'https://picsum.photos/seed/stanley/300/300', likes: 33, chats: 6, isSold: false },
  { id: '10', title: '에어팟 프로 2세대 USB-C (미개봉)', category: 'digital', location: '금호동', timeAgo: '2일 전', price: 230000, image: 'https://picsum.photos/seed/airpods/300/300', likes: 45, chats: 12, isSold: false },
];

export const COMMUNITY_CATEGORIES = [
  { id: 'all', label: '전체' },
  { id: 'question', label: '동네질문' },
  { id: 'restaurant', label: '동네맛집' },
  { id: 'daily', label: '일상' },
  { id: 'lost', label: '분실·실종' },
];

export const POSTS = [
  { id: '1', category: 'question', title: '성수동 자전거 수리 잘하는 곳 있나요?', preview: '접이식 자전거 체인이 끊어졌는데 근처 수리점 추천 부탁드려요!', image: 'https://picsum.photos/seed/bike/200/200', author: '왕십리고양이', location: '왕십리동', timeAgo: '3분 전', likes: 4, comments: 7 },
  { id: '2', category: 'restaurant', title: '성수동 골목 칼국수집 진짜 맛있어요 🍜', preview: '카페거리 골목 안쪽에 있는데 국물이 일품이에요. 줄 서서 먹을 만함!', image: 'https://picsum.photos/seed/noodle/200/200', author: '성수미식가', location: '성수동', timeAgo: '15분 전', likes: 31, comments: 12 },
  { id: '3', category: 'daily', title: '오늘 응봉산 노을 너무 예뻤어요', preview: '퇴근하다 찍었는데 이렇게 예쁠 줄 몰랐어요. 다들 한번씩 올라가 보세요!', image: 'https://picsum.photos/seed/sunset/200/200', author: '응봉산뷰', location: '응봉동', timeAgo: '32분 전', likes: 88, comments: 23 },
  { id: '4', category: 'lost', title: '검은 고양이 잃어버렸어요 😢', preview: '어제 저녁 행당동 근처에서 잃어버렸습니다. 이름은 까만이, 빨간 방울 달려있어요.', image: null, author: '행당동주민', location: '행당동', timeAgo: '1시간 전', likes: 12, comments: 18 },
  { id: '5', category: 'restaurant', title: '금호동 새로 생긴 베이커리 후기', preview: '크루아상이 진짜 맛있어요. 오전 11시면 다 팔리니까 일찍 가세요!', image: 'https://picsum.photos/seed/bakery/200/200', author: '금호빵순이', location: '금호동', timeAgo: '3시간 전', likes: 47, comments: 15 },
];

export const CHATS = [
  { id: '1', partner: '성수동철수', avatar: 'https://picsum.photos/seed/u1/100/100', lastMsg: '네 직거래 가능하신가요?', time: '방금', unread: 2, item: { title: '맥북 프로 M3', price: 2200000, image: 'https://picsum.photos/seed/mac/80/80' } },
  { id: '2', partner: '왕십리영희', avatar: 'https://picsum.photos/seed/u2/100/100', lastMsg: '내일 오전에 연락드릴게요!', time: '12분', unread: 0, item: { title: 'KALLAX 책장', price: 45000, image: 'https://picsum.photos/seed/kallax/80/80' } },
  { id: '3', partner: '금호동민준', avatar: 'https://picsum.photos/seed/u3/100/100', lastMsg: '가격 네고 가능할까요?', time: '1시간', unread: 1, item: { title: '에어포스1', price: 85000, image: 'https://picsum.photos/seed/af1/80/80' } },
  { id: '4', partner: '행당동수연', avatar: 'https://picsum.photos/seed/u4/100/100', lastMsg: '좋아요~ 내일 봬요!', time: '어제', unread: 0, item: { title: '다이슨 V15', price: 320000, image: 'https://picsum.photos/seed/dyson/80/80' } },
  { id: '5', partner: '옥수동지훈', avatar: 'https://picsum.photos/seed/u5/100/100', lastMsg: '아직 판매 중인가요?', time: '3일', unread: 0, item: { title: '닌텐도 스위치', price: 280000, image: 'https://picsum.photos/seed/switch/80/80' } },
];

export const MESSAGES = {
  '1': [
    { id: 'm1', text: '안녕하세요! 맥북 아직 판매 중인가요?', isMine: false, time: '오후 2:10' },
    { id: 'm2', text: '네 맞아요! 아직 판매 중입니다 :)', isMine: true, time: '오후 2:12' },
    { id: 'm3', text: '상태가 어떤가요? 스크래치는 없나요?', isMine: false, time: '오후 2:13' },
    { id: 'm4', text: '거의 새것이에요. 사용한 지 6개월이고 스크래치 없습니다!', isMine: true, time: '오후 2:14' },
    { id: 'm5', text: '네 직거래 가능하신가요?', isMine: false, time: '오후 2:15' },
  ],
  '2': [
    { id: 'm1', text: '책장 상태 어떤가요?', isMine: false, time: '오전 10:00' },
    { id: 'm2', text: '거의 새것이에요! 스크래치 없습니다', isMine: true, time: '오전 10:05' },
    { id: 'm3', text: '내일 오전에 연락드릴게요!', isMine: false, time: '오전 10:20' },
  ],
};
