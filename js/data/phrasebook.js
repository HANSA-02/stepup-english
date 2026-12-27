export const PHRASEBOOK_CATEGORIES = [
  { id: 'all', label: '전체', icon: '📚' },
  { id: 'airport', label: '공항·입국', icon: '✈️' },
  { id: 'transit', label: '스카이트레인·버스', icon: '🚇' },
  { id: 'cafe', label: '카페·팀홀튼', icon: '☕' },
  { id: 'dining', label: '식당·팁', icon: '🍽️' },
  { id: 'shopping', label: '쇼핑·호텔', icon: '🛍️' },
  { id: 'emergency', label: '도움·응급', icon: '🆘' }
];

export const VANCOUVER_PHRASES = [
  {
    id: 'vp-1',
    category: 'airport',
    en: 'I am here for vacation for ten days.',
    pron: '아이 엠 히어 포 베케이션 포 텐 데이즈',
    ko: '10일 동안 휴가차 왔습니다.',
    note: '입국심사 시 방문 목적과 기간을 한 번에 답할 때'
  },
  {
    id: 'vp-2',
    category: 'airport',
    en: 'I am staying at a hotel downtown.',
    pron: '아이 엠 스테잉 앳 어 호텔 다운타운',
    ko: '다운타운에 있는 호텔에 묵을 예정입니다.',
    note: '호텔 예약 확인서를 함께 준비해 두면 좋습니다.'
  },
  {
    id: 'vp-3',
    category: 'airport',
    en: 'Nothing to declare.',
    pron: '나씽 투 디클레어',
    ko: '세관에 신고할 물품이 없습니다.',
    note: 'Do you have anything to declare? 질문에 대한 답변'
  },
  {
    id: 'vp-4',
    category: 'airport',
    en: 'Where is the baggage claim?',
    pron: '웨어 이즈 더 배기지 클레임',
    ko: '수하물 찾는 곳이 어디인가요?',
    note: 'YVR 공항 도착 후 짐 찾으러 갈 때'
  },
  {
    id: 'vp-5',
    category: 'transit',
    en: 'Where can I buy a Compass card?',
    pron: '웨어 캔 아이 바이 어 컴패스 카드',
    ko: '컴패스 카드를 어디서 살 수 있나요?',
    note: '밴쿠버 대중교통 통합 카드 (신용카드 Tap도 가능)'
  },
  {
    id: 'vp-6',
    category: 'transit',
    en: 'Does this train go to Waterfront?',
    pron: '더즈 디스 트레인 고 투 워터프론트',
    ko: '이 열차가 워터프론트 역으로 가나요?',
    note: '스카이트레인 방향이 헷갈릴 때'
  },
  {
    id: 'vp-7',
    category: 'transit',
    en: 'Does this bus stop at Stanley Park?',
    pron: '더즈 디스 버스 스탑 앳 스탠리 파크',
    ko: '이 버스 스탠리 파크에 서나요?',
    note: '버스 탑승 시 기사님께 확인하기'
  },
  {
    id: 'vp-8',
    category: 'transit',
    en: 'You can drop me off right here, thank you.',
    pron: '유 캔 드랍 미 오프 라이트 히어 땡큐',
    ko: '바로 여기서 내려주시면 됩니다, 감사합니다.',
    note: '우버/택시 하차 시'
  },
  {
    id: 'vp-9',
    category: 'cafe',
    en: 'Can I get a medium Double-Double, please?',
    pron: '캔 아이 겟 어 미디엄 더블 더블 플리즈',
    ko: '미디엄 사이즈 더블더블 하나 주세요.',
    note: '팀홀튼 인기 메뉴: 크림 2 + 설탕 2 달달한 커피'
  },
  {
    id: 'vp-10',
    category: 'cafe',
    en: 'To go, please. / For here, please.',
    pron: '투 고 플리즈 / 포 히어 플리즈',
    ko: '포장할게요 / 매장에서 마실게요.',
    note: 'For here or to go? 에 대한 답변'
  },
  {
    id: 'vp-11',
    category: 'cafe',
    en: 'Light ice, please.',
    pron: '라이트 아이스 플리즈',
    ko: '얼음 적게 넣어주세요.',
    note: 'No ice(얼음 없이), Less sweet(덜 달게)'
  },
  {
    id: 'vp-12',
    category: 'dining',
    en: 'A table for two, please.',
    pron: '어 테이블 포 투 플리즈',
    ko: '두 명 자리 부탁합니다.',
    note: '식당 입구 호스트에게 인원수 말하기'
  },
  {
    id: 'vp-13',
    category: 'dining',
    en: 'What do you recommend?',
    pron: '왓 두 유 레코멘드',
    ko: '어떤 메뉴를 추천하시나요?',
    note: '로컬 맛집에서 인기 메뉴 물어볼 때'
  },
  {
    id: 'vp-14',
    category: 'dining',
    en: 'Can we have the check, please?',
    pron: '캔 위 해브 더 체크 플리즈',
    ko: '계산서 좀 주시겠어요?',
    note: '테이블에서 결제할 때 (일반 식당 팁은 보통 15~18%)'
  },
  {
    id: 'vp-15',
    category: 'dining',
    en: 'Can I get a to-go box for this?',
    pron: '캔 아이 겟 어 투고 박스 포 디스',
    ko: '남은 음식 포장할 박스 좀 주실 수 있나요?',
    note: '남은 음식을 싸 갈 때 자연스러운 표현'
  },
  {
    id: 'vp-16',
    category: 'shopping',
    en: 'I’m just looking, thank you.',
    pron: '아임 저스트 루킹 땡큐',
    ko: '그냥 둘러보는 중이에요, 감사합니다.',
    note: '직원이 말을 걸었을 때 부담 없이 응대하기'
  },
  {
    id: 'vp-17',
    category: 'shopping',
    en: 'Can I try this on?',
    pron: '캔 아이 트라이 디스 온',
    ko: '이거 입어봐도 될까요?',
    note: '피팅룸 위치는 Fitting room'
  },
  {
    id: 'vp-18',
    category: 'shopping',
    en: 'Can I leave my luggage here until check-in?',
    pron: '캔 아이 리브 마이 러기지 히어 언틸 체크인',
    ko: '체크인 전까지 여기 짐을 맡겨도 될까요?',
    note: '호텔 프론트 데스크에서'
  },
  {
    id: 'vp-19',
    category: 'emergency',
    en: 'Sorry, I don’t understand. Please speak slowly.',
    pron: '쏘리, 아이 돈트 언더스탠드. 플리즈 스픽 슬로울리',
    ko: '죄송하지만 못 알아들었어요. 천천히 말씀해 주세요.',
    note: '말이 빠를 때 가장 효과적인 요청'
  },
  {
    id: 'vp-20',
    category: 'emergency',
    en: 'Excuse me, where is the washroom?',
    pron: '익스큐즈 미, 웨어 이즈 더 워시룸',
    ko: '실례합니다, 화장실이 어디인가요?',
    note: '캐나다에서는 toilet 대신 washroom을 주로 씁니다.'
  },
  {
    id: 'vp-21',
    category: 'emergency',
    en: 'I don’t feel well. I need a pharmacy.',
    pron: '아이 돈트 필 웰. 아이 니드 어 파머시',
    ko: '몸이 안 좋아요. 약국에 가야 해요.',
    note: 'Shoppers Drug Mart / London Drugs가 대표 약국'
  }
];
