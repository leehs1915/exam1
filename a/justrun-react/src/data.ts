import type { Post } from './types'

/** Board names shown in the left nav (excluding the "전체" pseudo-category). */
export const BOARDS = [
  '자유게시판',
  '러닝 인증',
  '대회 후기',
  '장비 리뷰',
  '초보 질문',
  '크루 모집',
] as const

/** Accent dot color per category. */
export const CAT_DOTS: Record<string, string> = {
  전체: '#2563eb',
  '러닝 인증': '#0891b2',
  '대회 후기': '#7c3aed',
  '장비 리뷰': '#0d9488',
  '초보 질문': '#e8590c',
  '크루 모집': '#2563eb',
  자유게시판: '#64748b',
}

/** Short profile bios keyed by author name. */
export const BIOS: Record<string, string> = {
  나: '오늘도 달리는 중 · 목표 서브4',
  김서준: '미라클 모닝 러너 · 한강 러닝 애호가',
  이지은: '풀코스 완주 · 다음 목표 서브4',
  박도현: '장비 덕후 · 대회 페이서',
  최유나: '러닝 2주차 새싹 러너',
  정민호: '강남 러닝크루 리더',
  한소희: '주말 러너 · 트레일 입문 중',
  오세훈: '야간 러닝 마니아',
}

const AVATAR_PALETTE = [
  '#2563eb',
  '#0891b2',
  '#4f46e5',
  '#0d9488',
  '#7c3aed',
  '#64748b',
]

/** Deterministic avatar background color for a given name. */
export function colorFor(name: string): string {
  if (name === '나') return '#12151a'
  let h = 0
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 99991
  return AVATAR_PALETTE[h % AVATAR_PALETTE.length]
}

/** Avatar initial for a given name. */
export function initialFor(name: string): string {
  return name === '나' ? '런' : name[0]
}

/** Popularity score used for sorting and the 🔥 badge. */
export function scoreOf(p: Post): number {
  return p.likes * 3 + p.comments.length * 2 + p.views * 0.02
}

export const INITIAL_POSTS: Post[] = [
  {
    id: 7,
    cat: '러닝 인증',
    author: '오세훈',
    time: '방금 전',
    likes: 12,
    views: 88,
    liked: false,
    title: '야간 러닝 5km, 오늘도 조용히 완료',
    distance: '5.1km',
    pace: "5'48\"",
    duration: '29:34',
    body: '퇴근하고 집 근처 공원 한 바퀴.\n밤공기가 선선해서 딱 뛰기 좋았어요. 무리하지 않고 천천히, 대신 꾸준히가 목표입니다.\n\n내일도 나갈 수 있기를 🙏',
    comments: [{ author: '김서준', time: '방금 전', body: '야간 러닝 감성 최고죠 👏' }],
  },
  {
    id: 6,
    cat: '자유게시판',
    author: '한소희',
    time: '1시간 전',
    likes: 9,
    views: 143,
    liked: false,
    title: '비 오는 날 러닝, 다들 어떻게 하세요?',
    distance: '',
    pace: '',
    duration: '',
    body: '요즘 장마라 뛸 타이밍 잡기가 어렵네요.\n실내 러닝머신 파와 그냥 우비 입고 나가는 파, 다들 어느 쪽인가요? 우천 러닝 팁 있으면 공유 부탁해요!',
    comments: [
      { author: '박도현', time: '40분 전', body: '전 방수 캡 하나 쓰면 웬만한 비는 뚫고 나갑니다 ㅋㅋ' },
      { author: '최유나', time: '20분 전', body: '저는 무조건 트레드밀... 미끄러지는 게 무서워요' },
    ],
  },
  {
    id: 5,
    cat: '크루 모집',
    author: '정민호',
    time: '3시간 전',
    likes: 21,
    views: 302,
    liked: false,
    title: '평일 저녁 강남 러닝크루 신입 모집합니다 🏃',
    distance: '',
    pace: '',
    duration: '',
    body: '매주 화/목 저녁 7시 30분, 양재천에서 함께 뜁니다.\n\n- 평균 페이스 6분대, 초보 대환영\n- 5~8km 자유롭게\n- 러닝 후 가벼운 스트레칭까지\n\n부담 없이 댓글 남겨주세요. 함께 꾸준히 달려요!',
    comments: [{ author: '오세훈', time: '2시간 전', body: '오 양재천 좋죠. 이번 주 목요일 참여 가능할까요?' }],
  },
  {
    id: 4,
    cat: '초보 질문',
    author: '최유나',
    time: '5시간 전',
    likes: 34,
    views: 511,
    liked: false,
    title: '러닝 시작한 지 2주, 무릎이 아파요 ㅠㅠ',
    distance: '',
    pace: '',
    duration: '',
    body: '의욕이 앞서서 매일 5km씩 뛰었더니 무릎 바깥쪽이 시큰합니다.\n혹시 초보가 흔히 겪는 건가요? 쉬어야 할지 폼을 바꿔야 할지 조언 부탁드려요.',
    comments: [
      { author: '박도현', time: '4시간 전', body: '매일보다 격일부터 시작하세요. 회복이 훈련의 절반입니다.' },
      { author: '이지은', time: '3시간 전', body: '보폭을 조금 줄이고 케이던스를 올려보세요. 착지 충격이 확 줄어요.' },
      { author: '정민호', time: '2시간 전', body: '신발도 점검해보시고, 통증 지속되면 꼭 병원 가세요!' },
    ],
  },
  {
    id: 3,
    cat: '장비 리뷰',
    author: '박도현',
    time: '8시간 전',
    likes: 47,
    views: 892,
    liked: false,
    title: '나이키 알파플라이3 300km 사용 후기 (솔직 리뷰)',
    distance: '',
    pace: '',
    duration: '',
    body: '대회용으로 300km 정도 신어본 솔직한 후기입니다.\n\n장점: 반발력이 확실히 좋아 후반 페이스 유지에 유리했어요. 풀코스 자기기록 2분 단축.\n단점: 가격, 그리고 내구성. 300km 넘어가니 미드솔 눌림이 느껴집니다.\n\n결론 — 기록 목표가 뚜렷한 러너에게는 추천, 데일리화로는 비추천.',
    comments: [
      { author: '김서준', time: '6시간 전', body: '내구성 이슈 공감이요. 그래도 대회날 신으면 확실히 다르더라고요.' },
      { author: '한소희', time: '5시간 전', body: '데일리는 뭐 신으세요? 궁금합니다!' },
    ],
  },
  {
    id: 2,
    cat: '대회 후기',
    author: '이지은',
    time: '어제',
    likes: 63,
    views: 1204,
    liked: false,
    title: 'JTBC 서울마라톤 첫 풀코스 완주 후기 (4:12:08)',
    distance: '42.195km',
    pace: "5'58\"",
    duration: '4:12:08',
    body: '드디어 첫 풀코스를 완주했습니다!\n\n30km 지점 이른바 \'마의 구간\'에서 정말 포기하고 싶었지만, 응원해주신 분들 생각하며 버텼어요.\n잠실 골인 지점에서 눈물이 핑 돌더라고요.\n\n준비하시는 모든 분들, 완주의 순간은 정말 특별합니다. 우리 모두 화이팅! 🏅',
    comments: [
      { author: '최유나', time: '어제', body: '첫 풀코스 완주 축하드려요!! 정말 대단하세요 👏👏' },
      { author: '정민호', time: '어제', body: '4시간 12분이면 첫 풀코스에 엄청난 기록인데요? 존경합니다.' },
      { author: '오세훈', time: '20시간 전', body: '30km 벽 이야기 너무 공감돼요. 축하드립니다!' },
    ],
  },
  {
    id: 1,
    cat: '러닝 인증',
    author: '김서준',
    time: '어제',
    likes: 41,
    views: 765,
    liked: false,
    title: '오늘 아침 한강 10km 완주! 미라클 모닝 성공 🌅',
    distance: '10.2km',
    pace: "5'32\"",
    duration: '56:24',
    body: '새벽 5시 반에 일어나 한강으로.\n해 뜨는 거 보면서 뛰니까 하루가 통째로 선물 받은 기분이에요.\n\n한 달 전엔 3km도 힘들었는데 이젠 10km가 즐겁습니다. 꾸준함의 힘, 진짜네요.',
    comments: [{ author: '이지은', time: '어제', body: '미라클 모닝 러닝 최고죠! 저도 자극받고 갑니다 🔥' }],
  },
]
