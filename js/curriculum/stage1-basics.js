export const STAGE_1 = {
  id: 'stage-1',
  number: 1,
  title: 'Stage 1. 완전 기초 탈출',
  subtitle: '노베이스를 위한 영어 문장 뼈대, 기초 동사, 질문·부정, 숫자·시간',
  toeicBand: '노베이스 → 250점 수준',
  badge: '🌱',
  color: '#58CC02',
  units: [
    {
      id: 'u1',
      title: '영어 문장의 뼈대 & 첫인사',
      description: '영어는 "주어 + 동사" 순서! I am / You are / This is로 자기소개와 사물 말하기',
      icon: '👋',
      lessons: [
        {
          id: 'u1-l1',
          title: '핵심 인사와 I am / You are',
          subtitle: '영어 첫걸음: 나, 너, 상태 말하기',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: '한국어는 "나는 학생이다"처럼 동사가 맨 뒤에 오지만, 영어는 항상 "누가 + ~이다/한다" 순서로 먼저 말합니다.',
            patterns: [
              { en: 'I am Minho.', pron: '아이 엠 민호', ko: '저는 민호예요.', tip: '줄여서 I’m(아임)으로 많이 말해요.' },
              { en: 'Nice to meet you.', pron: '나이스 투 밋 유', ko: '만나서 반가워요.', tip: '처음 만난 사람에게 쓰는 만능 인사!' },
              { en: 'I am from Korea.', pron: '아이 엠 프롬 코리아', ko: '저는 한국에서 왔어요.', tip: '밴쿠버 입국심사·스몰토크 필수 문장!' }
            ],
            cultureTip: '캐나다에서는 가게에 들어가거나 직원과 눈이 마주치면 가볍게 "Hi, how are you?"라고 인사하는 문화가 자연스러워요.'
          },
          questions: [
            {
              id: 'u1-l1-q1',
              type: 'choice',
              grammarTag: '기초 인사',
              prompt: '다음 영어 표현의 알맞은 뜻은?',
              stem: 'Nice to meet you.',
              audioText: 'Nice to meet you.',
              pronunciation: '나이스 투 밋 유',
              options: ['만나서 반가워요.', '어디에 가세요?', '얼마인가요?', '미안합니다.'],
              answerIndex: 0,
              explanation: '"Nice to meet you."는 처음 만났을 때 "만나서 반가워요"라고 인사하는 기본 표현입니다.'
            },
            {
              id: 'u1-l1-q2',
              type: 'tile_order',
              grammarTag: 'be동사 어순',
              prompt: '"저는 한국에서 왔어요"를 영어로 조합하세요.',
              stem: '저는 한국에서 왔어요.',
              audioText: 'I am from Korea.',
              pronunciation: '아이 엠 프롬 코리아',
              answer: ['I', 'am', 'from', 'Korea.'],
              distractors: ['is', 'to'],
              explanation: '"I(나는) + am(~이다) + from(~출신) + Korea(한국)" 순서로 배치합니다.'
            },
            {
              id: 'u1-l1-q3',
              type: 'listening',
              grammarTag: '듣기 기초',
              prompt: '소리를 듣고 알맞은 영어 문장을 고르세요.',
              stem: '원어민 발음을 주의 깊게 들어보세요.',
              audioText: 'I am a tourist.',
              pronunciation: '아이 엠 어 투어리스트',
              options: ['I am a tourist.', 'I am a student.', 'You are a doctor.', 'He is my friend.'],
              answerIndex: 0,
              explanation: 'tourist는 "관광객"이라는 뜻으로, 입국심사에서도 자주 쓰는 단어입니다.'
            },
            {
              id: 'u1-l1-q4',
              type: 'choice',
              grammarTag: 'be동사 짝꿍',
              prompt: '빈칸에 알맞은 단어를 고르세요.',
              stem: 'You ___ very kind.',
              audioText: 'You are very kind.',
              pronunciation: '유 아 베리 카인드',
              options: ['am', 'are', 'is', 'be'],
              answerIndex: 1,
              explanation: '주어가 I일 때는 am, You/We/They일 때는 are, He/She/It일 때는 is를 씁니다.'
            },
            {
              id: 'u1-l1-q5',
              type: 'type_input',
              grammarTag: '직접 쓰기',
              prompt: '빈칸에 들어갈 be동사를 직접 입력하세요. (나는 피곤해요)',
              stem: 'I ___ tired.',
              audioText: 'I am tired.',
              pronunciation: '아이 엠 타이어드',
              acceptedAnswers: ['am'],
              hint: 'a_ (2글자)',
              explanation: '주어가 I(나는)이므로 am을 씁니다. "I’m tired."로 줄여 말할 수도 있어요.'
            },
            {
              id: 'u1-l1-q6',
              type: 'speaking',
              grammarTag: '말하기 연습',
              prompt: '소리 내어 따라 말해 보세요.',
              stem: 'Hi, I am from Korea.',
              meaning: '안녕하세요, 저는 한국에서 왔어요.',
              audioText: 'Hi, I am from Korea.',
              pronunciation: '하이, 아이 엠 프롬 코리아',
              targetPhrase: 'hi i am from korea',
              explanation: '짧고 또박또박하게 "하이, 아임 프롬 코리아"라고 말하면 어디서나 잘 통합니다.'
            }
          ]
        },
        {
          id: 'u1-l2',
          title: 'This is / That is & 사물 가리키기',
          subtitle: '이것, 저것, 내 가방·여권 말하기',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: '가까운 것은 This(이것), 먼 것은 That(저것)으로 가리킵니다. 물건 하나 앞에는 a/an을 붙이는 습관을 들이세요.',
            patterns: [
              { en: 'This is my passport.', pron: '디스 이즈 마이 패스포트', ko: '이것은 제 여권이에요.', tip: 'my(내), your(네)를 붙이면 a를 안 써요.' },
              { en: 'That is a bus stop.', pron: '댓 이즈 어 버스 스탑', ko: '저것은 버스 정류장이에요.', tip: '명사 1개 앞에는 a를 붙여요.' },
              { en: 'It is cold today.', pron: '잇 이즈 콜드 투데이', ko: '오늘 날씨가 춥네요.', tip: '날씨·시간을 말할 땐 가짜 주어 It을 씁니다.' }
            ]
          },
          questions: [
            {
              id: 'u1-l2-q1',
              type: 'choice',
              grammarTag: '지시대명사',
              prompt: '가까이 있는 내 가방을 가리키며 말할 때 알맞은 문장은?',
              stem: '이것은 제 가방이에요.',
              audioText: 'This is my bag.',
              pronunciation: '디스 이즈 마이 백',
              options: ['This is my bag.', 'That are my bag.', 'I am my bag.', 'These is my bag.'],
              answerIndex: 0,
              explanation: '가까운 단수 물건은 "This is ~"로 말합니다.'
            },
            {
              id: 'u1-l2-q2',
              type: 'tile_order',
              grammarTag: '관사 a/an',
              prompt: '"저것은 카페예요"를 영어로 조합하세요.',
              stem: '저것은 카페예요.',
              audioText: 'That is a cafe.',
              pronunciation: '댓 이즈 어 카페',
              answer: ['That', 'is', 'a', 'cafe.'],
              distractors: ['am', 'this'],
              explanation: '먼 곳에 있는 하나는 "That is a + 명사"로 표현합니다.'
            },
            {
              id: 'u1-l2-q3',
              type: 'choice',
              grammarTag: '날씨 It',
              prompt: '빈칸에 알맞은 주어를 고르세요.',
              stem: '___ is rainy in Vancouver.',
              audioText: 'It is rainy in Vancouver.',
              pronunciation: '잇 이즈 레이니 인 밴쿠버',
              options: ['I', 'It', 'You', 'They'],
              answerIndex: 1,
              explanation: '날씨를 말할 때는 항상 It을 주어로 씁니다. 밴쿠버 겨울엔 비(rainy)가 자주 와요!'
            },
            {
              id: 'u1-l2-q4',
              type: 'listening',
              grammarTag: '듣기 기초',
              prompt: '들리는 문장의 뜻으로 알맞은 것은?',
              stem: '발음을 듣고 뜻을 고르세요.',
              audioText: 'Here is my passport.',
              pronunciation: '히어 이즈 마이 패스포트',
              options: ['여기에 제 여권이 있습니다.', '제 여권을 잃어버렸어요.', '여권이 어디 있나요?', '저것은 제 티켓입니다.'],
              answerIndex: 0,
              explanation: '"Here is ~"는 물건을 건네줄 때 "여기 ~ 있습니다"라는 매우 유용한 표현입니다.'
            },
            {
              id: 'u1-l2-q5',
              type: 'type_input',
              grammarTag: '어휘 쓰기',
              prompt: '"이것은 물이에요"가 되도록 빈칸을 채우세요.',
              stem: '___ is water.',
              audioText: 'This is water.',
              pronunciation: '디스 이즈 워터',
              acceptedAnswers: ['This', 'this'],
              hint: 'T _ _ _ (가까운 이것)',
              explanation: '가까운 것은 This로 씁니다. 물(water)은 셀 수 없어서 a를 붙이지 않습니다.'
            }
          ]
        },
        {
          id: 'u1-l3',
          title: 'He / She / They & 소유격',
          subtitle: '우리 일행, 친구, 직원 가리키기',
          xp: 15,
          vancouverTag: false,
          guide: {
            summary: '남자는 He(그는), 여자는 She(그녀는), 여러 명이나 물건들은 They(그들은/그것들은)를 사용합니다.',
            patterns: [
              { en: 'He is my friend.', pron: '히 이즈 마이 프렌드', ko: '그는 제 친구예요.', tip: 'He / She는 항상 is와 짝꿍!' },
              { en: 'We are together.', pron: '위 아 투게더', ko: '저희는 일행(함께)이에요.', tip: '식당·입국심사에서 일행임을 말할 때 유용!' },
              { en: 'They are delicious.', pron: '데이 아 딜리셔스', ko: '그것들은 맛있어요.', tip: '음식 여러 개를 칭찬할 때 They are!' }
            ]
          },
          questions: [
            {
              id: 'u1-l3-q1',
              type: 'choice',
              grammarTag: '인칭대명사',
              prompt: '빈칸에 알맞은 단어를 고르세요.',
              stem: '___ is my sister. (그녀는 내 여동생이다)',
              audioText: 'She is my sister.',
              pronunciation: '쉬 이즈 마이 시스터',
              options: ['He', 'She', 'It', 'We'],
              answerIndex: 1,
              explanation: '여성을 가리킬 때는 She를 사용합니다.'
            },
            {
              id: 'u1-l3-q2',
              type: 'tile_order',
              grammarTag: '복수형 be동사',
              prompt: '"저희는 일행이에요(함께 왔어요)"를 조합하세요.',
              stem: '저희는 일행이에요.',
              audioText: 'We are together.',
              pronunciation: '위 아 투게더',
              answer: ['We', 'are', 'together.'],
              distractors: ['is', 'am'],
              explanation: 'We(우리는) 뒤에는 복수용 be동사인 are가 옵니다.'
            },
            {
              id: 'u1-l3-q3',
              type: 'choice',
              grammarTag: 'be동사 규칙',
              prompt: '문법상 올바른 문장은?',
              stem: 'be동사 쓰임이 맞는 것을 고르세요.',
              audioText: 'They are very helpful.',
              pronunciation: '데이 아 베리 헬프풀',
              options: ['They is very helpful.', 'They am very helpful.', 'They are very helpful.', 'They be very helpful.'],
              answerIndex: 2,
              explanation: 'They(그들은/그것들은)는 항상 are와 함께 쓰입니다.'
            },
            {
              id: 'u1-l3-q4',
              type: 'listening',
              grammarTag: '듣기 기초',
              prompt: '소리를 듣고 알맞은 뜻을 고르세요.',
              stem: '두 번까지 다시 들을 수 있어요.',
              audioText: 'She is at the hotel.',
              pronunciation: '쉬 이즈 앳 더 호텔',
              options: ['그녀는 호텔에 있어요.', '그는 공항에 있어요.', '우리는 카페에 있어요.', '그녀는 호텔로 가고 있어요.'],
              answerIndex: 0,
              explanation: '"at the hotel"은 "호텔에"라는 위치를 나타냅니다.'
            },
            {
              id: 'u1-l3-q5',
              type: 'speaking',
              grammarTag: '말하기 연습',
              prompt: '입국심사나 식당에서 쓸 수 있게 따라 말해 보세요.',
              stem: 'We are together.',
              meaning: '저희 일행입니다.',
              audioText: 'We are together.',
              pronunciation: '위 아 투게더',
              targetPhrase: 'we are together',
              explanation: '함께 온 일행과 같이 입국 심사대나 식당에 들어갈 때 바로 쓸 수 있는 표현입니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u2',
      title: '생존 기초 동사 5총사',
      description: 'want, need, have, like, go만 알아도 하고 싶은 말의 절반을 할 수 있어요',
      icon: '⚡',
      lessons: [
        {
          id: 'u2-l1',
          title: 'want & need: 원하고 필요한 것 말하기',
          subtitle: '커피 마시고 싶어요 / 도움이 필요해요',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: 'be동사(이다/있다)와 달리 일반 동사(want 원하다, need 필요하다)는 바로 뒤에 원하는 물건이나 to+동사를 붙입니다.',
            patterns: [
              { en: 'I want a hot coffee.', pron: '아이 원트 어 핫 커피', ko: '따뜻한 커피를 원해요.', tip: '주문할 땐 뒤에 please를 붙이면 훨씬 공손해요!' },
              { en: 'I need help.', pron: '아이 니드 헬프', ko: '도움이 필요해요.', tip: '긴급할 때 가장 짧고 명확한 문장!' },
              { en: 'I want to go to Downtown.', pron: '아이 원트 투 고 투 다운타운', ko: '다운타운에 가고 싶어요.', tip: 'want to + 동사원형 = ~하고 싶다' }
            ]
          },
          questions: [
            {
              id: 'u2-l1-q1',
              type: 'choice',
              grammarTag: '기초 동사',
              prompt: '"도움이 필요해요"를 영어로 바르게 말한 것은?',
              stem: '도움이 필요해요.',
              audioText: 'I need help.',
              pronunciation: '아이 니드 헬프',
              options: ['I need help.', 'I am help.', 'I go help.', 'I have help.'],
              answerIndex: 0,
              explanation: 'need는 "~이 필요하다"라는 뜻입니다. I am need라고 하지 않도록 주의하세요! (be동사와 일반동사 겹치지 않기)'
            },
            {
              id: 'u2-l1-q2',
              type: 'tile_order',
              grammarTag: 'want to + 동사',
              prompt: '"저는 휴식을 취하고 싶어요"를 조합하세요.',
              stem: '저는 쉬고 싶어요.',
              audioText: 'I want to rest.',
              pronunciation: '아이 원트 투 레스트',
              answer: ['I', 'want', 'to', 'rest.'],
              distractors: ['am', 'for'],
              explanation: '"~하고 싶다"는 want 뒤에 반드시 to를 붙여서 "want to + 동사"로 말합니다.'
            },
            {
              id: 'u2-l1-q3',
              type: 'listening',
              grammarTag: '듣기 훈련',
              prompt: '음성을 듣고 알맞은 문장을 고르세요.',
              stem: '원어민 발음을 들어보세요.',
              audioText: 'I need a map, please.',
              pronunciation: '아이 니드 어 맵, 플리즈',
              options: ['I need a map, please.', 'I have a bag, please.', 'I want a cup, please.', 'I like a hat, please.'],
              answerIndex: 0,
              explanation: 'map(지도)이 필요하다고 정중하게(please) 요청하는 문장입니다.'
            },
            {
              id: 'u2-l1-q4',
              type: 'type_input',
              grammarTag: '직접 쓰기',
              prompt: '"원하다"에 해당하는 영어 동사를 입력하세요.',
              stem: 'I ___ to drink water.',
              audioText: 'I want to drink water.',
              pronunciation: '아이 원트 투 드링크 워터',
              acceptedAnswers: ['want'],
              hint: 'w _ _ t',
              explanation: 'want to drink는 "마시고 싶다"라는 뜻입니다.'
            },
            {
              id: 'u2-l1-q5',
              type: 'choice',
              grammarTag: '실전 문법 함정',
              prompt: '노베이스가 가장 자주 틀리는 부분! 올바른 문장을 고르세요.',
              stem: '나는 가방을 하나 원한다.',
              audioText: 'I want a bag.',
              pronunciation: '아이 원트 어 백',
              options: ['I am want a bag.', 'I want a bag.', 'I wanting a bag.', 'I is want a bag.'],
              answerIndex: 1,
              explanation: 'want는 일반동사이므로 앞에 am을 함께 쓰지 않습니다. "I want ~"만 쓰세요!'
            }
          ]
        },
        {
          id: 'u2-l2',
          title: 'have & like: 가지고 있다 / 좋아하다',
          subtitle: '예약이 있어요, 매운 음식 좋아해요',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: 'have(가지고 있다/예약이 있다)와 like(좋아하다)는 주어가 He/She/It일 때 각각 has, likes로 바뀝니다.',
            patterns: [
              { en: 'I have a reservation.', pron: '아이 해브 어 레저베이션', ko: '예약이 있어요.', tip: '호텔·식당 체크인 필수 문장!' },
              { en: 'I like Canadian food.', pron: '아이 라이크 캐네이디언 푸드', ko: '캐나다 음식을 좋아해요.', tip: '대화 시작할 때 좋은 표현!' },
              { en: 'She has a ticket.', pron: '쉬 해즈 어 티켓', ko: '그녀는 티켓을 가지고 있어요.', tip: '3인칭 단수(He/She/It)는 has!' }
            ]
          },
          questions: [
            {
              id: 'u2-l2-q1',
              type: 'choice',
              grammarTag: '필수 회화',
              prompt: '호텔이나 식당 카운터에서 "예약했어요"라고 말할 때 맞는 표현은?',
              stem: '저는 예약이 있어요.',
              audioText: 'I have a reservation.',
              pronunciation: '아이 해브 어 레저베이션',
              options: ['I have a reservation.', 'I am a reservation.', 'I go a reservation.', 'I like a reservation.'],
              answerIndex: 0,
              explanation: '"예약이 있다"는 have를 써서 "I have a reservation."이라고 합니다.'
            },
            {
              id: 'u2-l2-q2',
              type: 'choice',
              grammarTag: '3인칭 단수',
              prompt: '빈칸에 알맞은 동사 형태를 고르세요.',
              stem: 'He ___ a good camera.',
              audioText: 'He has a good camera.',
              pronunciation: '히 해즈 어 굿 카메라',
              options: ['have', 'has', 'is have', 'having'],
              answerIndex: 1,
              explanation: '주어가 He/She/It 1명일 때 have는 has로 바뀝니다. (토익 Part 5에서도 단골!)'
            },
            {
              id: 'u2-l2-q3',
              type: 'tile_order',
              grammarTag: '어순 배열',
              prompt: '"저는 커피를 아주 좋아해요"를 영어로 만드세요.',
              stem: '저는 커피를 정말 좋아해요.',
              audioText: 'I really like coffee.',
              pronunciation: '아이 리얼리 라이크 커피',
              answer: ['I', 'really', 'like', 'coffee.'],
              distractors: ['am', 'has'],
              explanation: 'really(정말)는 동사 like 바로 앞에 넣으면 자연스럽습니다.'
            },
            {
              id: 'u2-l2-q4',
              type: 'listening',
              grammarTag: '듣기 기초',
              prompt: '들리는 문장의 뜻으로 알맞은 것은?',
              stem: '음성을 듣고 확인하세요.',
              audioText: 'I have two bags.',
              pronunciation: '아이 해브 투 백스',
              options: ['가방이 두 개 있어요.', '가방이 두 개 필요해요.', '가방 두 개를 좋아해요.', '가방을 잃어버렸어요.'],
              answerIndex: 0,
              explanation: 'two bags처럼 2개 이상일 때는 명사 뒤에 -s를 붙입니다.'
            },
            {
              id: 'u2-l2-q5',
              type: 'speaking',
              grammarTag: '말하기 연습',
              prompt: '호텔 체크인 연습! 따라 말해 보세요.',
              stem: 'Hello, I have a reservation.',
              meaning: '안녕하세요, 예약했습니다.',
              audioText: 'Hello, I have a reservation.',
              pronunciation: '헬로우, 아이 해브 어 레저베이션',
              targetPhrase: 'hello i have a reservation',
              explanation: '이 한 마디만 말하면 직원이 이름을 물어보며 친절히 안내해 줍니다.'
            }
          ]
        },
        {
          id: 'u2-l3',
          title: 'go & come: 장소로 이동하기',
          subtitle: 'to ~ 로 가다 / in, at 장소 표현',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: '어디로 갈 때는 "go to + 장소"를 씁니다. 단, home(집에) 앞에는 to를 쓰지 않고 그냥 "go home"이라고 해요.',
            patterns: [
              { en: 'I go to the station.', pron: '아이 고 투 더 스테이션', ko: '역에 가요.', tip: '특정 역·공항 앞에는 the를 붙여요.' },
              { en: 'I go to work by bus.', pron: '아이 고 투 워크 바이 버스', ko: '버스로 출근해요.', tip: '교통수단 앞에는 by (by bus, by train)!' },
              { en: 'Let’s go to Stanley Park.', pron: '렛츠 고 투 스탠리 파크', ko: '스탠리 파크에 가자.', tip: '밴쿠버 필수 명소! Let’s = ~하자' }
            ]
          },
          questions: [
            {
              id: 'u2-l3-q1',
              type: 'choice',
              grammarTag: '전치사 to',
              prompt: '빈칸에 알맞은 전치사를 고르세요.',
              stem: 'I go ___ the airport by train.',
              audioText: 'I go to the airport by train.',
              pronunciation: '아이 고 투 디 에어포트 바이 트레인',
              options: ['to', 'at', 'on', 'with'],
              answerIndex: 0,
              explanation: '어디론가 이동할 때는 방향을 뜻하는 to를 써서 "go to + 장소"로 말합니다.'
            },
            {
              id: 'u2-l3-q2',
              type: 'tile_order',
              grammarTag: '교통수단 by',
              prompt: '"우리는 버스를 타고 가요"를 조합하세요.',
              stem: '우리는 버스로 가요.',
              audioText: 'We go by bus.',
              pronunciation: '위 고 바이 버스',
              answer: ['We', 'go', 'by', 'bus.'],
              distractors: ['to', 'in'],
              explanation: '"교통수단을 타고"는 by bus, by subway, by taxi처럼 by 뒤에 관사(a/the) 없이 씁니다.'
            },
            {
              id: 'u2-l3-q3',
              type: 'choice',
              grammarTag: '예외 표현',
              prompt: '올바른 문장을 고르세요. (집에 가다)',
              stem: '나는 집에 가고 싶다.',
              audioText: 'I want to go home.',
              pronunciation: '아이 원트 투 고 홈',
              options: ['I want to go to home.', 'I want to go home.', 'I want go home.', 'I am go home.'],
              answerIndex: 1,
              explanation: 'home 자체가 "집으로"라는 부사 역할도 하기 때문에 go to home이 아니라 "go home"이라고 씁니다.'
            },
            {
              id: 'u2-l3-q4',
              type: 'type_input',
              grammarTag: '교통수단 전치사',
              prompt: '"~을 타고"를 뜻하는 짧은 전치사를 입력하세요.',
              stem: 'I go to downtown ___ SkyTrain.',
              audioText: 'I go to downtown by SkyTrain.',
              pronunciation: '아이 고 투 다운타운 바이 스카이트레인',
              acceptedAnswers: ['by'],
              hint: 'b_ (2글자)',
              explanation: '스카이트레인(밴쿠버 전철)을 타고 갈 때도 "by SkyTrain"이라고 합니다.'
            },
            {
              id: 'u2-l3-q5',
              type: 'listening',
              grammarTag: '듣기 연습',
              prompt: '음성을 듣고 알맞은 뜻을 고르세요.',
              stem: '잘 들어보세요.',
              audioText: 'Let’s go to the beach.',
              pronunciation: '렛츠 고 투 더 비치',
              options: ['해변에 갑시다.', '호텔로 돌아갑시다.', '식당에 도착했어요.', '해변이 멀어요.'],
              answerIndex: 0,
              explanation: '"Let’s ~"는 상대에게 "우리 ~하자"라고 제안할 때 씁니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u3',
      title: '질문하고 거절·부정하기',
      description: 'Do you...? / Is it...? / What·Where·How much로 물어보고 I don’t로 답하기',
      icon: '❓',
      lessons: [
        {
          id: 'u3-l1',
          title: 'Do you...? & I don’t (일반동사 질문/부정)',
          subtitle: '있나요? / 이해 못 했어요 / 원하지 않아요',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: '일반동사 문장을 질문으로 만들 땐 맨 앞에 Do를 붙이고, "안 한다"고 부정할 땐 동사 앞에 don’t를 붙입니다.',
            patterns: [
              { en: 'Do you have Wi-Fi?', pron: '두 유 해브 와이파이', ko: '와이파이 있나요?', tip: '가게·카페에서 가장 많이 쓰는 질문 패턴!' },
              { en: 'I don’t understand.', pron: '아이 돈트 언더스탠드', ko: '이해하지 못했어요.', tip: '말이 빠를 때 당황하지 말고 이 문장을 쓰세요!' },
              { en: 'I don’t need a bag.', pron: '아이 돈트 니드 어 백', ko: '봉투는 필요 없어요.', tip: '캐나다 마트/카페에서는 봉투가 유료인 경우가 많아요.' }
            ]
          },
          questions: [
            {
              id: 'u3-l1-q1',
              type: 'choice',
              grammarTag: '의문문 Do you',
              prompt: '카페에서 "와이파이 있나요?"라고 물어볼 때 맞는 문장은?',
              stem: '와이파이가 있나요?',
              audioText: 'Do you have Wi-Fi?',
              pronunciation: '두 유 해브 와이파이',
              options: ['Are you have Wi-Fi?', 'Do you have Wi-Fi?', 'Have you are Wi-Fi?', 'You do Wi-Fi?'],
              answerIndex: 1,
              explanation: 'have는 일반동사이므로 질문할 때 Are가 아니라 Do를 맨 앞에 둡니다.'
            },
            {
              id: 'u3-l1-q2',
              type: 'tile_order',
              grammarTag: '부정문 don’t',
              prompt: '"저는 잘 모르겠어요"를 영어로 조합하세요.',
              stem: '저는 모르겠어요.',
              audioText: 'I don’t know.',
              pronunciation: '아이 돈트 노우',
              answer: ['I', 'don’t', 'know.'],
              distractors: ['am not', 'do'],
              explanation: 'know(알다)의 부정은 "don’t know"입니다. "I not know"는 틀린 표현이에요.'
            },
            {
              id: 'u3-l1-q3',
              type: 'listening',
              grammarTag: '듣기 필수표현',
              prompt: '들리는 문장의 알맞은 상황은?',
              stem: '원어민 발음을 들어보세요.',
              audioText: 'Sorry, I don’t understand.',
              pronunciation: '쏘리, 아이 돈트 언더스탠드',
              options: ['상대방 말을 이해 못 했을 때', '길이 어딘지 알려줄 때', '계산을 마쳤을 때', '예약을 취소할 때'],
              answerIndex: 0,
              explanation: 'understand는 "이해하다"입니다. 못 알아들었을 땐 "Sorry, I don’t understand."라고 말하면 상대가 천천히 다시 말해줍니다.'
            },
            {
              id: 'u3-l1-q4',
              type: 'type_input',
              grammarTag: '직접 쓰기',
              prompt: '빈칸에 알맞은 부정어(줄임말 또는 두 단어)를 입력하세요.',
              stem: 'I ___ need a receipt. (영수증은 필요 없어요)',
              audioText: 'I don’t need a receipt.',
              pronunciation: '아이 돈트 니드 어 리싯',
              acceptedAnswers: ["don't", 'don’t', 'do not'],
              hint: "d _ _ ' t",
              explanation: 'receipt(리싯, p는 묵음!)는 영수증입니다. 필요 없을 땐 "I don’t need ~"를 쓰세요.'
            },
            {
              id: 'u3-l1-q5',
              type: 'speaking',
              grammarTag: '말하기 연습',
              prompt: '캐나다 마트 계산대에서 자주 쓰는 표현을 연습해 보세요.',
              stem: 'I don’t need a bag, thank you.',
              meaning: '봉투는 필요 없어요, 감사합니다.',
              audioText: 'I don’t need a bag, thank you.',
              pronunciation: '아이 돈트 니드 어 백, 땡큐',
              targetPhrase: 'i dont need a bag thank you',
              explanation: '밴쿠버에서는 쇼핑백(bag)을 살지 물어보는 경우가 많아 바로 답할 수 있으면 편합니다.'
            }
          ]
        },
        {
          id: 'u3-l2',
          title: '5W1H 핵심 질문 (Where / What / How much)',
          subtitle: '어디예요? / 얼마예요? / 무엇인가요?',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: '궁금한 핵심 단어(Where 어디, What 무엇, How much 얼마)를 문장 맨 앞에 먼저 던지면 질문이 완성됩니다!',
            patterns: [
              { en: 'Where is the restroom?', pron: '웨어 이즈 더 레스트룸', ko: '화장실이 어디예요?', tip: '북미에서는 toilet보다 restroom / washroom을 써요! 특히 캐나다는 washroom도 아주 많이 써요.' },
              { en: 'How much is this?', pron: '하우 머치 이즈 디스', ko: '이거 얼마예요?', tip: '가격을 물을 때 무조건 쓰는 1순위 표현!' },
              { en: 'What time is it?', pron: '왓 타임 이즈 잇', ko: '몇 시예요?', tip: 'What time = 몇 시' }
            ],
            cultureTip: '캐나다에서는 화장실을 "Washroom(워시룸)"이라고 부르는 경우가 매우 많아요. 표지판도 Washrooms라고 적혀 있으니 꼭 기억하세요!'
          },
          questions: [
            {
              id: 'u3-l2-q1',
              type: 'choice',
              grammarTag: '캐나다 실전 어휘',
              prompt: '캐나다에서 "화장실이 어디 있나요?"라고 가장 자연스럽게 묻는 말은?',
              stem: '화장실이 어디 있나요?',
              audioText: 'Where is the washroom?',
              pronunciation: '웨어 이즈 더 워시룸',
              options: ['Where is the washroom?', 'What is the washroom?', 'How much is the washroom?', 'Who is the washroom?'],
              answerIndex: 0,
              explanation: '장소를 물을 땐 Where, 캐나다에선 화장실로 washroom 또는 restroom을 씁니다.'
            },
            {
              id: 'u3-l2-q2',
              type: 'tile_order',
              grammarTag: '가격 묻기',
              prompt: '"이거 얼마예요?"를 조합하세요.',
              stem: '이거 얼마예요?',
              audioText: 'How much is this?',
              pronunciation: '하우 머치 이즈 디스',
              answer: ['How', 'much', 'is', 'this?'],
              distractors: ['many', 'are'],
              explanation: '가격은 셀 수 없는 금액 개념이라 How many가 아니라 "How much is this?"를 씁니다.'
            },
            {
              id: 'u3-l2-q3',
              type: 'listening',
              grammarTag: '듣기 기초',
              prompt: '원어민의 질문을 듣고 알맞은 대답을 고르세요.',
              stem: '질문을 잘 들어보세요.',
              audioText: 'Where is your hotel?',
              pronunciation: '웨어 이즈 유어 호텔',
              options: ['It is near Waterfront Station.', 'I stay for five days.', 'It is twenty dollars.', 'Yes, I am from Korea.'],
              answerIndex: 0,
              explanation: '"Where is ~?"는 위치를 묻는 질문이므로 "Waterfront역 근처에 있어요"가 알맞은 대답입니다.'
            },
            {
              id: 'u3-l2-q4',
              type: 'type_input',
              grammarTag: '의문사 쓰기',
              prompt: '"이것은 무엇인가요?"가 되도록 빈칸을 채우세요.',
              stem: '___ is this?',
              audioText: 'What is this?',
              pronunciation: '왓 이즈 디스',
              acceptedAnswers: ['What', 'what'],
              hint: 'W _ _ t',
              explanation: '무엇인지 물을 때는 What을 문장 맨 앞에 씁니다.'
            },
            {
              id: 'u3-l2-q5',
              type: 'speaking',
              grammarTag: '말하기 연습',
              prompt: '밴쿠버 현지에서 가장 자주 쓰게 될 질문 중 하나입니다.',
              stem: 'Excuse me, where is the washroom?',
              meaning: '실례합니다, 화장실이 어디 있나요?',
              audioText: 'Excuse me, where is the washroom?',
              pronunciation: '익스큐즈 미, 웨어 이즈 더 워시룸',
              targetPhrase: 'excuse me where is the washroom',
              explanation: '말을 걸 때는 "Excuse me"로 시작하면 훨씬 자연스럽고 정중합니다.'
            }
          ]
        },
        {
          id: 'u3-l3',
          title: 'Can I...? & Is there...?: 가능/존재 묻기',
          subtitle: '~해도 될까요? / 근처에 ~가 있나요?',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: '내가 뭘 해도 되는지 허락·요청할 땐 "Can I ~?", 어떤 장소나 물건이 있는지 물을 땐 "Is there ~?"를 씁니다.',
            patterns: [
              { en: 'Can I get a menu?', pron: '캔 아이 겟 어 메뉴', ko: '메뉴판 좀 주실 수 있나요?', tip: '식당·카페에서 뭐든 달라고 할 때 "Can I get ~?" 만능!' },
              { en: 'Can I pay by card?', pron: '캔 아이 페이 바이 카드', ko: '카드로 결제해도 되나요?', tip: 'pay by card (카드 결제), pay in cash (현금 결제)' },
              { en: 'Is there a cafe near here?', pron: '이즈 데어 어 카페 니어 히어', ko: '이 근처에 카페가 있나요?', tip: 'near here = 여기 근처에' }
            ]
          },
          questions: [
            {
              id: 'u3-l3-q1',
              type: 'choice',
              grammarTag: '요청 패턴',
              prompt: '카드로 계산할 수 있는지 물어볼 때 알맞은 문장은?',
              stem: '카드로 결제할 수 있나요?',
              audioText: 'Can I pay by card?',
              pronunciation: '캔 아이 페이 바이 카드',
              options: ['Can I pay by card?', 'Do I card pay?', 'Is there pay card?', 'Am I pay card?'],
              answerIndex: 0,
              explanation: '"제가 ~할 수 있나요?"는 항상 "Can I + 동사원형 ~?"으로 시작합니다.'
            },
            {
              id: 'u3-l3-q2',
              type: 'tile_order',
              grammarTag: '존재 묻기',
              prompt: '"이 근처에 약국이 있나요?"를 조합하세요.',
              stem: '이 근처에 약국이 있나요?',
              audioText: 'Is there a pharmacy near here?',
              pronunciation: '이즈 데어 어 파머시 니어 히어',
              answer: ['Is', 'there', 'a', 'pharmacy', 'near', 'here?'],
              distractors: ['Are', 'have'],
              explanation: '"~가 있나요?"는 "Is there a + 단수명사 ~?" 패턴을 씁니다. (pharmacy = 약국)'
            },
            {
              id: 'u3-l3-q3',
              type: 'listening',
              grammarTag: '듣기 기초',
              prompt: '음성을 듣고 알맞은 뜻을 고르세요.',
              stem: '들어보세요.',
              audioText: 'Can I sit here?',
              pronunciation: '캔 아이 싯 히어',
              options: ['여기 앉아도 될까요?', '여기가 제 자리인가요?', '이 자리 예약되었나요?', '여기서 내리나요?'],
              answerIndex: 0,
              explanation: 'sit은 "앉다", here은 "여기에"라는 뜻입니다.'
            },
            {
              id: 'u3-l3-q4',
              type: 'type_input',
              grammarTag: '만능 요청',
              prompt: '"물 한 잔 주실 수 있나요?" 빈칸을 채우세요.',
              stem: '___ I get some water?',
              audioText: 'Can I get some water?',
              pronunciation: '캔 아이 겟 썸 워터',
              acceptedAnswers: ['Can', 'can'],
              hint: 'C _ n',
              explanation: '식당이나 비행기에서 물, 냅킨, 메뉴를 요청할 때 "Can I get ~?"는 최고로 유용한 표현입니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u4',
      title: '숫자·시간·가격·기초 길 안내',
      description: '버스 번호, 달러 가격, 시간, 왼쪽/오른쪽 방향 감각 익히기',
      icon: '🕒',
      lessons: [
        {
          id: 'u4-l1',
          title: '가격·시간 읽기 (1~100, 달러)',
          subtitle: '13 vs 30 구별하기 & $4.50 듣기',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: '13(thirteen)과 30(thirty)처럼 헷갈리는 숫자 강세와 가격 듣기를 익힙니다. 캐나다에서는 가격표에 세금(GST/PST)이 빠져 있는 경우가 대부분이에요.',
            patterns: [
              { en: 'It is fifteen dollars.', pron: '잇 이즈 피프틴 달러즈', ko: '15달러입니다.', tip: '-teen(13~19)은 뒤를 길게, -ty(30~90)는 앞을 세게!' },
              { en: 'Five thirty in the afternoon.', pron: '파이브 써티 인 디 애프터눈', ko: '오후 5시 30분이요.', tip: '시간은 "시 + 분" 순서로 숫자만 읽으면 됩니다!' },
              { en: 'About ten minutes.', pron: '어바웃 텐 미닛츠', ko: '약 10분 정도요.', tip: 'about + 숫자 = 대략 ~' }
            ]
          },
          questions: [
            {
              id: 'u4-l1-q1',
              type: 'listening',
              grammarTag: '숫자 듣기',
              prompt: '원어민이 말하는 금액으로 알맞은 것은?',
              stem: '숫자 발음에 집중해 보세요.',
              audioText: 'That will be fifteen dollars.',
              pronunciation: '댓 윌 비 피프틴 달러즈',
              options: ['$15', '$50', '$5', '$55'],
              answerIndex: 0,
              explanation: 'fifteen은 15, fifty는 50입니다.'
            },
            {
              id: 'u4-l1-q2',
              type: 'choice',
              grammarTag: '시간 말하기',
              prompt: '"오전 9시 20분"을 영어로 가장 간단하게 말한 것은?',
              stem: '오전 9시 20분',
              audioText: 'Nine twenty A.M.',
              pronunciation: '나인 트웬티 에이엠',
              options: ['Nine twenty A.M.', 'Twenty nine P.M.', 'Nine two zero', 'Ten twenty A.M.'],
              answerIndex: 0,
              explanation: '시간을 말할 때는 "시(nine) + 분(twenty)" 순서로 읽고 오전이면 A.M., 오후면 P.M.을 붙입니다.'
            },
            {
              id: 'u4-l1-q3',
              type: 'tile_order',
              grammarTag: '기간 말하기',
              prompt: '"걸어서 약 10분 정도예요"를 조합하세요.',
              stem: '걸어서 약 10분 정도예요.',
              audioText: 'About ten minutes on foot.',
              pronunciation: '어바웃 텐 미닛츠 온 풋',
              answer: ['About', 'ten', 'minutes', 'on', 'foot.'],
              distractors: ['by', 'hours'],
              explanation: '걸어서 이동할 때는 "on foot" 또는 "walking"을 씁니다.'
            },
            {
              id: 'u4-l1-q4',
              type: 'type_input',
              grammarTag: '숫자 철자',
              prompt: '숫자 40에 해당하는 영어 단어를 입력하세요. (fourteen 주의!)',
              stem: 'The ticket is ___ dollars. ($40)',
              audioText: 'The ticket is forty dollars.',
              pronunciation: '더 티켓 이즈 포티 달러즈',
              acceptedAnswers: ['forty'],
              hint: 'f _ _ t y (u가 빠집니다!)',
              explanation: 'four는 u가 있지만 40(forty)에는 u가 들어가지 않습니다. 토익/기초 철자 단골 함정!'
            }
          ]
        },
        {
          id: 'u4-l2',
          title: '방향 & 위치 전치사 (left, right, next to)',
          subtitle: '직진, 좌회전, ~옆에, 건너편에',
          xp: 15,
          vancouverTag: true,
          guide: {
            summary: '길을 물어보고 상대방의 대답을 알아듣기 위한 필수 방향 단어 5가지: straight(직진), left(왼쪽), right(오른쪽), next to(~옆에), across from(~건너편에).',
            patterns: [
              { en: 'Go straight two blocks.', pron: '고 스트레이트 투 블록스', ko: '두 블록 직진하세요.', tip: '북미 도시는 바둑판 모양이라 "block(블록)" 단위를 자주 써요.' },
              { en: 'Turn left at the corner.', pron: '턴 레프트 앳 더 코너', ko: '모퉁이에서 왼쪽으로 도세요.', tip: 'Turn left(좌회전), Turn right(우회전)' },
              { en: 'It is next to the bank.', pron: '잇 이즈 넥스트 투 더 뱅크', ko: '은행 바로 옆에 있어요.', tip: 'next to = ~의 바로 옆에' }
            ]
          },
          questions: [
            {
              id: 'u4-l2-q1',
              type: 'listening',
              grammarTag: '길 안내 듣기',
              prompt: '안내를 듣고 올바른 방향을 고르세요.',
              stem: '상대방의 길 안내를 들어보세요.',
              audioText: 'Go straight and turn right.',
              pronunciation: '고 스트레이트 앤 턴 라이트',
              options: ['직진한 다음 오른쪽으로 도세요.', '직진한 다음 왼쪽으로 도세요.', '뒤로 돌아서 오른쪽으로 가세요.', '두 블록 지나 건너편에 있어요.'],
              answerIndex: 0,
              explanation: 'Go straight(직진) + turn right(우회전)입니다.'
            },
            {
              id: 'u4-l2-q2',
              type: 'choice',
              grammarTag: '위치 전치사',
              prompt: '"카페는 역 바로 옆에 있어요"에서 빈칸에 알맞은 것은?',
              stem: 'The cafe is ___ the station.',
              audioText: 'The cafe is next to the station.',
              pronunciation: '더 카페 이즈 넥스트 투 더 스테이션',
              options: ['next to', 'turn left', 'straight', 'by'],
              answerIndex: 0,
              explanation: 'next to는 "~의 바로 옆에"라는 위치 표현입니다.'
            },
            {
              id: 'u4-l2-q3',
              type: 'tile_order',
              grammarTag: '길 묻기',
              prompt: '"여기로 가면 되나요? (맞는 길인가요?)"를 조합하세요.',
              stem: '제가 이쪽으로 가는 게 맞나요?',
              audioText: 'Am I going the right way?',
              pronunciation: '엠 아이 고잉 더 라이트 웨이',
              answer: ['Am', 'I', 'going', 'the', 'right', 'way?'],
              distractors: ['Do', 'left'],
              explanation: '"the right way"는 "올바른 길"이라는 뜻입니다.'
            },
            {
              id: 'u4-l2-q4',
              type: 'type_input',
              grammarTag: '단어 쓰기',
              prompt: '"오른쪽" 또는 "맞는"이라는 뜻의 단어를 입력하세요.',
              stem: 'Turn ___ at the traffic light.',
              audioText: 'Turn right at the traffic light.',
              pronunciation: '턴 라이트 앳 더 트래픽 라이트',
              acceptedAnswers: ['right'],
              hint: 'r _ _ _ t',
              explanation: 'Turn right는 오른쪽으로 돌다, Turn left는 왼쪽으로 돌다입니다.'
            }
          ]
        },
        {
          id: 'u4-l3',
          title: 'Stage 1 종합 복습: 첫 대화 시뮬레이션',
          subtitle: '인사 + 출신 + 필요 + 길 묻기 총정리',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: 'Stage 1에서 배운 4가지 핵심(be동사, 일반동사, 질문, 방향/숫자)을 실제 짧은 대화 속에서 연결해 봅니다.',
            patterns: [
              { en: 'Excuse me, I’m lost.', pron: '익스큐즈 미, 아임 로스트', ko: '실례합니다, 길을 잃었어요.', tip: '지도 들고 있을 때 가장 잘 통하는 구조 요청!' },
              { en: 'I’m looking for this address.', pron: '아임 루킹 포 디스 어드레스', ko: '이 주소를 찾고 있어요.', tip: '폰 화면을 보여주며 이 한 마디를 말하세요!' }
            ]
          },
          questions: [
            {
              id: 'u4-l3-q1',
              type: 'choice',
              grammarTag: '실전 종합',
              prompt: '구글맵 주소를 폰으로 보여주며 행인에게 도움을 청할 때 가장 자연스러운 문장은?',
              stem: '실례합니다, 이 주소를 찾고 있어요.',
              audioText: 'Excuse me, I am looking for this address.',
              pronunciation: '익스큐즈 미, 아이 엠 루킹 포 디스 어드레스',
              options: [
                'Excuse me, I am looking for this address.',
                'Excuse me, I am address.',
                'How much is this address?',
                'I don’t need this address.'
              ],
              answerIndex: 0,
              explanation: '"look for ~"는 "~을 찾다"라는 뜻으로, 현재 찾고 있는 중이므로 "I am looking for ~"를 씁니다.'
            },
            {
              id: 'u4-l3-q2',
              type: 'tile_order',
              grammarTag: '종합 배열',
              prompt: '"제 영어를 잘 못해서, 천천히 말씀해 주시겠어요?"의 핵심 부분을 조합하세요.',
              stem: '천천히 말씀해 주세요.',
              audioText: 'Please speak slowly.',
              pronunciation: '플리즈 스픽 슬로울리',
              answer: ['Please', 'speak', 'slowly.'],
              distractors: ['fast', 'am'],
              explanation: '상대 말이 너무 빠를 때 "Please speak slowly."라고 말하면 누구나 배려해 줍니다.'
            },
            {
              id: 'u4-l3-q3',
              type: 'listening',
              grammarTag: '종합 듣기',
              prompt: '상대방의 대답을 듣고 맞으면 알맞은 반응을 고르세요.',
              stem: '들리는 말을 이해해 보세요.',
              audioText: 'It is across from the SkyTrain station.',
              pronunciation: '잇 이즈 어크로스 프롬 더 스카이트레인 스테이션',
              options: ['스카이트레인 역 건너편에 있어요.', '스카이트레인 역 안에 있어요.', '스카이트레인 역은 닫았어요.', '여기서 버스를 타야 해요.'],
              answerIndex: 0,
              explanation: '"across from ~"은 "~의 길 건너편에"라는 아주 자주 쓰이는 위치 표현입니다.'
            },
            {
              id: 'u4-l3-q4',
              type: 'speaking',
              grammarTag: '생존 말하기',
              prompt: '실제 상황에서 당황하지 않도록 소리 내어 연습하세요!',
              stem: 'Excuse me, I am looking for this address.',
              meaning: '실례합니다, 이 주소를 찾고 있어요.',
              audioText: 'Excuse me, I am looking for this address.',
              pronunciation: '익스큐즈 미, 아이 엠 루킹 포 디스 어드레스',
              targetPhrase: 'excuse me i am looking for this address',
              explanation: '휴대폰 지도 화면을 함께 보여주며 말하면 밴쿠버 시민들이 친절하게 방향을 알려줄 거예요.'
            }
          ]
        }
      ]
    }
  ]
};
