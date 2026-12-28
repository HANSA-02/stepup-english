export const VOCAB_LEVELS = [
  { id: 'all', label: '전체', icon: '📚' },
  { id: 'basic', label: '기초(노베이스)', icon: '🌱' },
  { id: 'vancouver', label: '밴쿠버 실전', icon: '🍁' },
  { id: 'intermediate', label: '초중급', icon: '🚀' },
  { id: 'toeic', label: '토익 700+', icon: '🏆' }
];

export const ENGLISH_VOCAB = [
  // 기초
  { id: 'ev-1', level: 'basic', word: 'reservation', pron: '레저베이션', pos: '명사', meaning: '예약', example: 'I have a reservation under Kim.', exampleKo: '김이라는 이름으로 예약이 되어 있습니다.' },
  { id: 'ev-2', level: 'basic', word: 'passport', pron: '패스포트', pos: '명사', meaning: '여권', example: 'Here is my passport.', exampleKo: '여기 제 여권이 있습니다.' },
  { id: 'ev-3', level: 'basic', word: 'understand', pron: '언더스탠드', pos: '동사', meaning: '이해하다', example: 'Sorry, I don’t understand.', exampleKo: '죄송하지만 이해하지 못했어요.' },
  { id: 'ev-4', level: 'basic', word: 'slowly', pron: '슬로울리', pos: '부사', meaning: '천천히', example: 'Could you speak slowly, please?', exampleKo: '천천히 말씀해 주실 수 있나요?' },
  { id: 'ev-5', level: 'basic', word: 'address', pron: '어드레스', pos: '명사', meaning: '주소', example: 'I am looking for this address.', exampleKo: '이 주소를 찾고 있어요.' },
  { id: 'ev-6', level: 'basic', word: 'delicious', pron: '딜리셔스', pos: '형용사', meaning: '맛있는', example: 'Everything is delicious!', exampleKo: '음식이 전부 맛있네요!' },
  { id: 'ev-7', level: 'basic', word: 'across from', pron: '어크로스 프롬', pos: '전치사구', meaning: '~의 건너편에', example: 'The bank is across from the station.', exampleKo: '은행은 역 건너편에 있습니다.' },
  { id: 'ev-8', level: 'basic', word: 'together', pron: '투게더', pos: '부사', meaning: '함께 / 일행으로', example: 'We are traveling together.', exampleKo: '저희는 함께 여행 중입니다.' },

  // 밴쿠버 실전
  { id: 'ev-9', level: 'vancouver', word: 'washroom', pron: '워시룸', pos: '명사', meaning: '화장실 (캐나다 표준 표현)', example: 'Excuse me, where is the washroom?', exampleKo: '실례합니다, 화장실이 어디 있나요?' },
  { id: 'ev-10', level: 'vancouver', word: 'declare', pron: '디클레어', pos: '동사', meaning: '(세관에) 신고하다', example: 'I have nothing to declare.', exampleKo: '신고할 물품이 없습니다.' },
  { id: 'ev-11', level: 'vancouver', word: 'baggage claim', pron: '배기지 클레임', pos: '명사구', meaning: '수하물 찾는 곳', example: 'Follow the signs to baggage claim.', exampleKo: '수하물 찾는 곳 표지판을 따라가세요.' },
  { id: 'ev-12', level: 'vancouver', word: 'transfer', pron: '트랜스퍼', pos: '동사/명사', meaning: '환승하다 / 환승', example: 'Where do I need to transfer?', exampleKo: '어디서 갈아타야 하나요?' },
  { id: 'ev-13', level: 'vancouver', word: 'receipt', pron: '리싯 (p 묵음)', pos: '명사', meaning: '영수증', example: 'Would you like a copy of your receipt?', exampleKo: '영수증 사본이 필요하신가요?' },
  { id: 'ev-14', level: 'vancouver', word: 'separate / split', pron: '세퍼릿 / 스플릿', pos: '형용사/동사', meaning: '따로 계산하다 / 나누다', example: 'Could we split the bill?', exampleKo: '각자 나눠서 계산할 수 있을까요?' },
  { id: 'ev-15', level: 'vancouver', word: 'fitting room', pron: '피팅 룸', pos: '명사구', meaning: '탈의실', example: 'The fitting rooms are in the back.', exampleKo: '탈의실은 안쪽에 있습니다.' },
  { id: 'ev-16', level: 'vancouver', word: 'pharmacy', pron: '파머시', pos: '명사', meaning: '약국', example: 'Is there a pharmacy near here?', exampleKo: '이 근처에 약국이 있나요?' },
  { id: 'ev-17', level: 'vancouver', word: 'luggage', pron: '러기지', pos: '명사(불가산)', meaning: '수하물 / 짐', example: 'Can I leave my luggage here?', exampleKo: '여기 짐을 좀 맡겨도 될까요?' },
  { id: 'ev-18', level: 'vancouver', word: 'drop off', pron: '드랍 오프', pos: '구동사', meaning: '(차로) 내려주다', example: 'You can drop me off right here.', exampleKo: '바로 여기서 내려주시면 돼요.' },

  // 초중급
  { id: 'ev-19', level: 'intermediate', word: 'recommend', pron: '레코멘드', pos: '동사', meaning: '추천하다', example: 'What menu item do you recommend?', exampleKo: '어떤 메뉴를 추천하시나요?' },
  { id: 'ev-20', level: 'intermediate', word: 'reschedule', pron: '리스케줄', pos: '동사', meaning: '일정을 다시 잡다(변경하다)', example: 'I need to reschedule my booking.', exampleKo: '예약 일정을 변경해야 합니다.' },
  { id: 'ev-21', level: 'intermediate', word: 'in advance', pron: '인 어드밴스', pos: '부사구', meaning: '미리 / 사전에', example: 'We should book tickets in advance.', exampleKo: '표를 미리 예매하는 게 좋겠어요.' },
  { id: 'ev-22', level: 'intermediate', word: 'despite', pron: '디스파이트', pos: '전치사', meaning: '~에도 불구하고 (+ 명사)', example: 'Despite the rain, we walked around Stanley Park.', exampleKo: '비에도 불구하고 스탠리 파크를 산책했어요.' },
  { id: 'ev-23', level: 'intermediate', word: 'available', pron: '어베일러블', pos: '형용사', meaning: '이용 가능한 / 시간이 되는', example: 'Are seats available for tonight?', exampleKo: '오늘 밤 자리가 남아 있나요?' },
  { id: 'ev-24', level: 'intermediate', word: 'convenient', pron: '컨비니언트', pos: '형용사', meaning: '편리한', example: 'SkyTrain is fast and convenient.', exampleKo: '스카이트레인은 빠르고 편리합니다.' },
  { id: 'ev-25', level: 'intermediate', word: 'apologize', pron: '어폴로자이즈', pos: '동사', meaning: '사과하다', example: 'We apologize for the delay.', exampleKo: '지연된 점에 대해 사과드립니다.' },
  { id: 'ev-26', level: 'intermediate', word: 'experience', pron: '익스피리언스', pos: '명사/동사', meaning: '경험 / 경력', example: 'She has five years of sales experience.', exampleKo: '그녀는 5년의 영업 경력이 있습니다.' },

  // 토익 700+
  { id: 'ev-27', level: 'toeic', word: 'deadline', pron: '데드라인', pos: '명사', meaning: '마감 기한 (짝꿍: meet)', example: 'We worked hard to meet the deadline.', exampleKo: '마감 기한을 맞추기 위해 열심히 일했습니다.' },
  { id: 'ev-28', level: 'toeic', word: 'attach', pron: '어태치', pos: '동사', meaning: '첨부하다', example: 'Please find the attached invoice.', exampleKo: '첨부된 청구서를 확인해 주세요.' },
  { id: 'ev-29', level: 'toeic', word: 'invoice', pron: '인보이스', pos: '명사', meaning: '청구서 / 송장', example: 'The invoice will be sent by email.', exampleKo: '청구서는 이메일로 발송될 예정입니다.' },
  { id: 'ev-30', level: 'toeic', word: 'submit', pron: '서브밋', pos: '동사', meaning: '제출하다', example: 'All applications must be submitted by Friday.', exampleKo: '모든 지원서는 금요일까지 제출되어야 합니다.' },
  { id: 'ev-31', level: 'toeic', word: 'postpone', pron: '포스트폰', pos: '동사', meaning: '연기하다 (= put off)', example: 'The meeting was postponed until next week.', exampleKo: '회의가 다음 주로 연기되었습니다.' },
  { id: 'ev-32', level: 'toeic', word: 'currently', pron: '커런틀리', pos: '부사', meaning: '현재 / 지금', example: 'Tickets are currently available online only.', exampleKo: '티켓은 현재 온라인으로만 구매 가능합니다.' },
  { id: 'ev-33', level: 'toeic', word: 'qualified', pron: '퀄리파이드', pos: '형용사', meaning: '자격을 갖춘', example: 'We are hiring a qualified manager.', exampleKo: '자격을 갖춘 매니저를 채용하고 있습니다.' },
  { id: 'ev-34', level: 'toeic', word: 'significantly', pron: '시그니피컨틀리', pos: '부사', meaning: '크게 / 상당히', example: 'The update will significantly improve speed.', exampleKo: '업데이트로 속도가 크게 향상될 것입니다.' },
  { id: 'ev-35', level: 'toeic', word: 'maintenance', pron: '메인테넌스', pos: '명사', meaning: '유지보수 / 정기 점검', example: 'The elevator is under scheduled maintenance.', exampleKo: '승강기가 정기 점검 중입니다.' },
  { id: 'ev-36', level: 'toeic', word: 'additional', pron: '어디셔널', pos: '형용사', meaning: '추가의', example: 'It will be shipped at no additional charge.', exampleKo: '추가 비용 없이 발송해 드립니다.' }
];
