export const STAGE_2 = {
  id: 'stage-2',
  number: 2,
  title: 'Stage 2. 밴쿠버 30일 실전 회화',
  subtitle: '공항 입국심사부터 스카이트레인, 팀홀튼, 팁 문화, 쇼핑까지 현지 생존 완성',
  toeicBand: '250 → 450점 수준',
  badge: '🍁',
  color: '#1CB0F6',
  units: [
    {
      id: 'u5',
      title: '밴쿠버 공항(YVR) & 캐나다 입국심사',
      description: '입국심사관 질문 알아듣고 1초 만에 대답하기, 짐 찾기',
      icon: '✈️',
      lessons: [
        {
          id: 'u5-l1',
          title: '입국심사 단골 질문 3대장',
          subtitle: '방문 목적, 체류 기간, 숙소 위치 답하기',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '캐나다 YVR 공항 입국심사에서는 주로 3가지만 묻습니다: ① 왜 왔나요?(Purpose) ② 얼마나 있나요?(How long) ③ 어디서 묵나요?(Where staying). 단답형으로 또렷하게 답해도 충분합니다!',
            patterns: [
              { en: 'I am here for sightseeing.', pron: '아이 엠 히어 포 사이트시잉', ko: '관광하러 왔어요.', tip: '간단하게 "Vacation(휴가)" 또는 "Tourism(관광)"이라고 답해도 OK!' },
              { en: 'For ten days.', pron: '포 텐 데이즈', ko: '10일 동안이요.', tip: '기간 앞에는 for를 붙여서 "For + 숫자 + days"' },
              { en: 'I am staying at a hotel downtown.', pron: '아이 엠 스테잉 앳 어 호텔 다운타운', ko: '다운타운 호텔에 묵어요.', tip: '호텔 예약 확인서(프린트/캡처)를 손에 들고 있으면 최고!' }
            ],
            cultureTip: 'YVR 밴쿠버 공항에는 한국어 안내 표지판과 무인 입국키오스크(e-Gate)도 잘 되어 있지만, 마지막 심사관 확인 질문에는 영어로 짧게 답해야 합니다.'
          },
          questions: [
            {
              id: 'u5-l1-q1',
              type: 'listening',
              grammarTag: '입국심사 듣기',
              prompt: '입국심사관의 질문을 듣고 가장 알맞은 대답을 고르세요.',
              stem: '심사관이 이렇게 물어본다면?',
              audioText: 'What is the purpose of your visit?',
              pronunciation: '왓 이즈 더 퍼포즈 오브 유어 비짓',
              options: [
                'I am here for vacation.',
                'I arrived two hours ago.',
                'My bag is black.',
                'Yes, I have a return ticket.'
              ],
              answerIndex: 0,
              explanation: '"purpose of your visit"은 방문 목적을 묻는 표현입니다. vacation(휴가)이나 sightseeing(관광)으로 답하세요.'
            },
            {
              id: 'u5-l1-q2',
              type: 'listening',
              grammarTag: '체류 기간',
              prompt: '질문을 듣고 알맞은 대답을 고르세요.',
              stem: '심사관 질문 듣기',
              audioText: 'How long are you staying in Canada?',
              pronunciation: '하우 롱 아 유 스테잉 인 캐나다',
              options: ['For two weeks.', 'At a hotel.', 'With my sister.', 'By Air Canada.'],
              answerIndex: 0,
              explanation: '"How long ~?"은 기간을 묻는 질문이므로 "For + 기간"으로 답합니다.'
            },
            {
              id: 'u5-l1-q3',
              type: 'tile_order',
              grammarTag: '문장 만들기',
              prompt: '"저는 7일 동안 머물 거예요"를 조합하세요.',
              stem: '저는 7일 동안 머물 거예요.',
              audioText: 'I will stay for seven days.',
              pronunciation: '아이 윌 스테이 포 세븐 데이즈',
              answer: ['I', 'will', 'stay', 'for', 'seven', 'days.'],
              distractors: ['on', 'hotel'],
              explanation: '미래 계획을 말할 때는 "I will + 동사원형"을 사용합니다.'
            },
            {
              id: 'u5-l1-q4',
              type: 'choice',
              grammarTag: '세관 질문',
              prompt: '"신고할 물품이 있나요?"(Do you have anything to declare?)에 "없어요"라고 답할 때는?',
              stem: '신고할 물품이 없어요.',
              audioText: 'Nothing to declare.',
              pronunciation: '나씽 투 디클레어',
              options: ['Nothing to declare.', 'Yes, I have everything.', 'I am declaring you.', 'No, I am staying.'],
              answerIndex: 0,
              explanation: '신고할 물건(담배/주류 한도 초과, 육류, 고액 현금 등)이 없으면 "Nothing to declare." 또는 "No, I don’t."라고 답합니다.'
            },
            {
              id: 'u5-l1-q5',
              type: 'speaking',
              grammarTag: '입국심사 스피킹',
              prompt: '목적과 기간을 한 번에 말하는 연습을 해보세요.',
              stem: 'I am here for vacation for ten days.',
              meaning: '10일 동안 휴가차 왔습니다.',
              audioText: 'I am here for vacation for ten days.',
              pronunciation: '아이 엠 히어 포 베케이션 포 텐 데이즈',
              targetPhrase: 'i am here for vacation for ten days',
              explanation: '이 한 문장으로 방문 목적과 체류 기간 두 가지 질문에 한 번에 답할 수 있어요!'
            }
          ]
        },
        {
          id: 'u5-l2',
          title: '공항 수하물 & 유심/환전/픽업',
          subtitle: '짐 찾는 곳, 분실 문의, 시내 가는 법',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '공항에서 빠져나오기 전 꼭 만나는 표현: baggage claim(수하물 찾는 곳), currency exchange(환전소), Canada Line(공항↔다운타운 스카이트레인).',
            patterns: [
              { en: 'Where is the baggage claim?', pron: '웨어 이즈 더 배기지 클레임', ko: '수하물 찾는 곳이 어디예요?', tip: '짐 찾는 곳은 baggage claim!' },
              { en: 'My suitcase didn’t come out.', pron: '마이 수트케이스 디든트 컴 아웃', ko: '제 캐리어가 안 나왔어요.', tip: '짐 분실 시 수하물 태그를 보여주며 말하세요.' },
              { en: 'Where do I catch the SkyTrain?', pron: '웨어 두 아이 캐치 더 스카이트레인', ko: '스카이트레인을 어디서 타나요?', tip: 'catch a train/bus = 기차/버스를 타다' }
            ]
          },
          questions: [
            {
              id: 'u5-l2-q1',
              type: 'choice',
              grammarTag: '공항 어휘',
              prompt: '비행기에서 내린 뒤 위탁 수하물(캐리어)을 찾으러 가야 할 곳의 표지판은?',
              stem: '수하물 찾는 곳',
              audioText: 'Baggage Claim',
              pronunciation: '배기지 클레임',
              options: ['Baggage Claim', 'Departures', 'Boarding Gate', 'Lost and Found'],
              answerIndex: 0,
              explanation: 'Baggage Claim은 수하물 수취대, Departures는 출발층, Boarding Gate는 탑승구입니다.'
            },
            {
              id: 'u5-l2-q2',
              type: 'tile_order',
              grammarTag: '교통편 묻기',
              prompt: '"다운타운으로 가는 기차를 어디서 타나요?"를 조합하세요.',
              stem: '다운타운 가는 기차를 어디서 타나요?',
              audioText: 'Where can I take the train to downtown?',
              pronunciation: '웨어 캔 아이 테이크 더 트레인 투 다운타운',
              answer: ['Where', 'can', 'I', 'take', 'the', 'train', 'to', 'downtown?'],
              distractors: ['is', 'for'],
              explanation: '"take the train to + 목적지"는 "~로 가는 기차를 타다"입니다.'
            },
            {
              id: 'u5-l2-q3',
              type: 'type_input',
              grammarTag: '공항 단어',
              prompt: '"캐리어(여행 가방)"를 뜻하는 영어 단어를 입력하세요.',
              stem: 'I cannot find my ___.',
              audioText: 'I cannot find my suitcase.',
              pronunciation: '아이 캔낫 파인드 마이 수트케이스',
              acceptedAnswers: ['suitcase', 'luggage', 'bag'],
              hint: 's _ _ t c _ _ e (또는 luggage)',
              explanation: '바퀴 달린 큰 여행 가방은 suitcase 또는 luggage라고 합니다.'
            },
            {
              id: 'u5-l2-q4',
              type: 'listening',
              grammarTag: '공항 안내 듣기',
              prompt: '직원의 안내를 듣고 뜻으로 알맞은 것을 고르세요.',
              stem: '안내 멘트 듣기',
              audioText: 'Follow the signs for Canada Line.',
              pronunciation: '팔로우 더 사인즈 포 캐나다 라인',
              options: [
                '캐나다 라인(전철) 표지판을 따라가세요.',
                '캐나다 라인은 오늘 운행하지 않습니다.',
                '버스 정류장은 1층 밖에 있습니다.',
                '티켓은 기차 안에서 구매하세요.'
              ],
              answerIndex: 0,
              explanation: 'follow the signs는 "표지판을 따라가다"라는 뜻입니다. YVR 공항에서 시내까지는 Canada Line 스카이트레인으로 약 25분 걸려요!'
            }
          ]
        },
        {
          id: 'u5-l3',
          title: '입국·공항 실전 롤플레이',
          subtitle: '비행기 안 기내 요청부터 입국 완료까지',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '장거리 비행 중 승무원에게 필요한 걸 요청하고, 입국 심사대에서 왕복 티켓을 확인하는 표현까지 마무리합니다.',
            patterns: [
              { en: 'Can I have a blanket, please?', pron: '캔 아이 해브 어 블랭킷 플리즈', ko: '담요 하나 주실 수 있나요?', tip: 'blanket(담요), headphones(이어폰), water(물)' },
              { en: 'Here is my return ticket.', pron: '히어 이즈 마이 리턴 티켓', ko: '여기 제 귀국 항공권이 있어요.', tip: 'return ticket = 왕복/귀국 티켓' }
            ]
          },
          questions: [
            {
              id: 'u5-l3-q1',
              type: 'choice',
              grammarTag: '기내 회화',
              prompt: '비행기가 추워서 승무원에게 담요를 요청할 때 맞는 단어는?',
              stem: 'Can I get a ___, please?',
              audioText: 'Can I get a blanket, please?',
              pronunciation: '캔 아이 겟 어 블랭킷 플리즈',
              options: ['blanket', 'passport', 'receipt', 'suitcase'],
              answerIndex: 0,
              explanation: 'blanket은 담요, pillow는 베개입니다.'
            },
            {
              id: 'u5-l3-q2',
              type: 'listening',
              grammarTag: '입국심사 확인',
              prompt: '심사관 질문을 듣고 알맞은 답을 고르세요.',
              stem: '질문 듣기',
              audioText: 'Do you have a return ticket?',
              pronunciation: '두 유 해브 어 리턴 티켓',
              options: [
                'Yes, I fly back on February 5th.',
                'I like window seats.',
                'The airport is very big.',
                'No, I am from downtown.'
              ],
              answerIndex: 0,
              explanation: '"return ticket(귀국 티켓)이 있나요?"에 대한 대답은 "네, ○월 ○일에 돌아가요"가 가장 정확합니다.'
            },
            {
              id: 'u5-l3-q3',
              type: 'tile_order',
              grammarTag: '문장 조합',
              prompt: '"제 자리 위로 가방 올리는 걸 도와주시겠어요?"의 핵심 문장을 만드세요.',
              stem: '이것 좀 도와주실 수 있나요?',
              audioText: 'Could you help me with this?',
              pronunciation: '쿠드 유 헬프 미 위드 디스',
              answer: ['Could', 'you', 'help', 'me', 'with', 'this?'],
              distractors: ['Do', 'for'],
              explanation: 'Can you보다 한 단계 더 정중한 부탁은 "Could you ~?"입니다.'
            },
            {
              id: 'u5-l3-q4',
              type: 'speaking',
              grammarTag: '말하기 연습',
              prompt: '어디서든 도움을 요청할 수 있는 만능 정중 표현을 말해 보세요.',
              stem: 'Excuse me, could you help me with this?',
              meaning: '실례합니다, 이것 좀 도와주실 수 있나요?',
              audioText: 'Excuse me, could you help me with this?',
              pronunciation: '익스큐즈 미, 쿠드 유 헬프 미 위드 디스',
              targetPhrase: 'excuse me could you help me with this',
              explanation: '무거운 짐, 키오스크 작동, 길 찾기 등 어디서나 통하는 만능 표현입니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u6',
      title: '밴쿠버 교통: SkyTrain·버스·우버',
      description: 'Compass 카드 충전, 환승, 기사님께 내릴 곳 확인하기',
      icon: '🚇',
      lessons: [
        {
          id: 'u6-l1',
          title: 'Compass Card 구매와 요금 존(Zone)',
          subtitle: '밴쿠버 대중교통 카드 사고 충전하기',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '밴쿠버 대중교통(SkyTrain, Bus, SeaBus)은 Compass Card(컴패스 카드)나 컨택리스 신용카드(Tap)로 탑승합니다. 역 안 자판기나 직원에게 말할 표현을 익혀요.',
            patterns: [
              { en: 'Where can I buy a Compass card?', pron: '웨어 캔 아이 바이 어 컴패스 카드', ko: '컴패스 카드를 어디서 사나요?', tip: '모든 스카이트레인 역 자판기(Vending machine)에서 살 수 있어요.' },
              { en: 'I want to load twenty dollars.', pron: '아이 원트 투 로드 트웬티 달러즈', ko: '20달러를 충전하고 싶어요.', tip: '카드 충전은 top up 또는 load라고 해요.' },
              { en: 'Does this train go to Waterfront?', pron: '더즈 디스 트레인 고 투 워터프론트', ko: '이 열차가 워터프론트 역으로 가나요?', tip: '타기 전 헷갈릴 때 쓰는 최고의 확인 질문!' }
            ],
            cultureTip: '밴쿠버 스카이트레인은 타실 때와 내리실 때 모두 개찰구(Fare gate)에 카드를 태그(Tap in / Tap out)해야 합니다! 버스는 탈 때만 태그하면 돼요.'
          },
          questions: [
            {
              id: 'u6-l1-q1',
              type: 'choice',
              grammarTag: '교통 질문',
              prompt: '타려는 기차가 목적지(Waterfront)로 가는지 확인할 때 알맞은 질문은?',
              stem: '이 기차는 워터프론트로 가나요?',
              audioText: 'Does this train go to Waterfront?',
              pronunciation: '더즈 디스 트레인 고 투 워터프론트',
              options: [
                'Does this train go to Waterfront?',
                'Is this train Waterfront?',
                'Do you go Waterfront?',
                'Where is Waterfront train?'
              ],
              answerIndex: 0,
              explanation: '주어가 this train(3인칭 단수 사물)이므로 일반동사 질문은 Do가 아니라 "Does this train go to ~?"를 씁니다.'
            },
            {
              id: 'u6-l1-q2',
              type: 'tile_order',
              grammarTag: '환승 묻기',
              prompt: '"어디서 갈아타야 하나요?"를 조합하세요.',
              stem: '어디서 환승해야 하나요?',
              audioText: 'Where do I need to transfer?',
              pronunciation: '웨어 두 아이 니드 투 트랜스퍼',
              answer: ['Where', 'do', 'I', 'need', 'to', 'transfer?'],
              distractors: ['am', 'change'],
              explanation: '교통편을 갈아타다(환승하다)는 transfer라고 합니다.'
            },
            {
              id: 'u6-l1-q3',
              type: 'listening',
              grammarTag: '듣기 훈련',
              prompt: '역 직원의 안내를 듣고 맞는 뜻을 고르세요.',
              stem: '안내 듣기',
              audioText: 'Please tap your card when you exit.',
              pronunciation: '플리즈 탭 유어 카드 웬 유 엑짓',
              options: [
                '나가실 때 카드를 태그해 주세요.',
                '카드를 기계에 넣고 뽑아주세요.',
                '여기서 카드를 구매하셔야 합니다.',
                '현금은 받지 않습니다.'
              ],
              answerIndex: 0,
              explanation: 'tap(가볍게 대다/태그하다), exit(나가다)라는 뜻입니다.'
            },
            {
              id: 'u6-l1-q4',
              type: 'type_input',
              grammarTag: '필수 동사',
              prompt: '"환승하다"라는 뜻의 단어를 입력하세요.',
              stem: 'You need to ___ at Commercial-Broadway.',
              audioText: 'You need to transfer at Commercial-Broadway.',
              pronunciation: '유 니드 투 트랜스퍼 앳 커머셜 브로드웨이',
              acceptedAnswers: ['transfer'],
              hint: 't _ _ n s f _ r',
              explanation: 'Commercial-Broadway는 밴쿠버의 대표적인 환승역입니다.'
            }
          ]
        },
        {
          id: 'u6-l2',
          title: '버스 & 우버(Uber) 타기',
          subtitle: '내릴 정류장 확인, 내릴게요, 목적지 전달',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '캐나다 버스는 내릴 정류장 안내가 작거나 헷갈릴 때 기사님께 미리 말씀드리면 친절히 알려주십니다. 버스 내릴 땐 "Thank you!" 인사하는 문화도 멋져요.',
            patterns: [
              { en: 'Does this bus stop at Granville Island?', pron: '더즈 디스 버스 스탑 앳 그랜빌 아일랜드', ko: '이 버스 그랜빌 아일랜드에 서나요?', tip: 'stop at + 정류장 = ~에 정차하다' },
              { en: 'Could you let me know when we get there?', pron: '쿠드 유 렛 미 노우 웬 위 겟 데어', ko: '거기 도착하면 알려주시겠어요?', tip: '기사님께 미리 부탁하는 표현!' },
              { en: 'You can drop me off right here.', pron: '유 캔 드랍 미 오프 라이트 히어', ko: '바로 여기서 내려주시면 돼요.', tip: '우버/택시에서 "여기서 내려주세요"' }
            ]
          },
          questions: [
            {
              id: 'u6-l2-q1',
              type: 'choice',
              grammarTag: '버스 회화',
              prompt: '버스 기사님께 "이 버스 스탠리 파크에 서나요?"라고 물을 때 맞는 것은?',
              stem: '이 버스 스탠리 파크에 정차하나요?',
              audioText: 'Does this bus stop at Stanley Park?',
              pronunciation: '더즈 디스 버스 스탑 앳 스탠리 파크',
              options: [
                'Does this bus stop at Stanley Park?',
                'Is this bus Stanley Park?',
                'Can I stop Stanley Park?',
                'Where is Stanley Park bus?'
              ],
              answerIndex: 0,
              explanation: '정차하는지 물을 때는 "Does this bus stop at + 장소?"를 씁니다.'
            },
            {
              id: 'u6-l2-q2',
              type: 'tile_order',
              grammarTag: '우버/택시',
              prompt: '"여기서 내려주실 수 있나요?"를 조합하세요.',
              stem: '여기서 내려주시겠어요?',
              audioText: 'Can you drop me off here?',
              pronunciation: '캔 유 드랍 미 오프 히어',
              answer: ['Can', 'you', 'drop', 'me', 'off', 'here?'],
              distractors: ['take', 'on'],
              explanation: '"drop someone off"는 "(차로 태워다 주고) 내려주다"라는 핵심 구동사입니다.'
            },
            {
              id: 'u6-l2-q3',
              type: 'listening',
              grammarTag: '듣기 연습',
              prompt: '우버 기사님이 건네는 인사·확인을 듣고 알맞은 답을 고르세요.',
              stem: '기사님 말 듣기',
              audioText: 'Are you Minho? Going to Gastown?',
              pronunciation: '아 유 민호? 고잉 투 개스타운?',
              options: [
                'Yes, that’s me. Thank you!',
                'No, I don’t like gas.',
                'I am from Korea.',
                'Two blocks straight.'
              ],
              answerIndex: 0,
              explanation: '우버 탈 때 기사님이 이름과 목적지를 확인하면 "Yes, that’s me.(네, 맞아요)"라고 답하면 됩니다.'
            },
            {
              id: 'u6-l2-q4',
              type: 'speaking',
              grammarTag: '실전 스피킹',
              prompt: '버스에 내려서 기사님께 인사하거나, 미리 도착 알림을 부탁해 보세요.',
              stem: 'Excuse me, could you let me know at Stanley Park?',
              meaning: '실례합니다, 스탠리 파크에 도착하면 알려주실 수 있나요?',
              audioText: 'Excuse me, could you let me know at Stanley Park?',
              pronunciation: '익스큐즈 미, 쿠드 유 렛 미 노우 앳 스탠리 파크',
              targetPhrase: 'excuse me could you let me know at stanley park',
              explanation: '초행길 버스 탈 때 가장 마음이 편해지는 표현입니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u7',
      title: '카페(팀홀튼) & 레스토랑 + 팁 문화',
      description: '사이즈·얼음·포장/매장 주문부터 계산서·팁(15~20%)까지 완벽 대비',
      icon: '☕',
      lessons: [
        {
          id: 'u7-l1',
          title: '팀홀튼(Tim Hortons) & 카페 주문 완전정복',
          subtitle: 'For here or to go? / Double-Double 주문하기',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '캐나다 국민 카페 팀홀튼(Tim Hortons)이나 로컬 카페에서 가장 자주 듣는 질문: "For here or to go?(매장/포장?)", "What size?(사이즈?)". 주문할 땐 "Can I get ~?" 하나로 끝내세요!',
            patterns: [
              { en: 'Can I get a medium iced latte?', pron: '캔 아이 겟 어 미디엄 아이스드 라떼', ko: '미디엄 아이스 라떼 하나 주세요.', tip: '사이즈(Small/Medium/Large)를 음료 이름 앞에 말해요!' },
              { en: 'For here, please. / To go, please.', pron: '포 히어 플리즈 / 투 고 플리즈', ko: '매장에서 마실게요 / 포장할게요.', tip: '직원: "For here or to go?" → 이 둘 중 하나로 답하세요.' },
              { en: 'A medium Double-Double, please.', pron: '어 미디엄 더블 더블 플리즈', ko: '미디엄 더블더블 하나 주세요.', tip: '캐나다 시그니처! 크림 2 + 설탕 2 들어간 달달한 커피예요.' }
            ],
            cultureTip: '캐나다에서는 이름을 물어보는 카페가 많아요(픽업 컵에 적기 위해). 발음하기 어려운 이름이면 짧은 영어 닉네임 하나 정해두면 편합니다!'
          },
          questions: [
            {
              id: 'u7-l1-q1',
              type: 'listening',
              grammarTag: '카페 필수 듣기',
              prompt: '카페 직원의 질문을 듣고 "포장할게요"에 해당하는 답을 고르세요.',
              stem: '직원의 질문 듣기',
              audioText: 'Is that for here or to go?',
              pronunciation: '이즈 댓 포 히어 오어 투 고',
              options: ['To go, please.', 'For here, please.', 'Medium, please.', 'By card, please.'],
              answerIndex: 0,
              explanation: '"for here"은 매장 식사, "to go"는 포장(테이크아웃)입니다. 한국식 "테이크아웃(Take out)"보다 북미에선 "To go"를 훨씬 많이 써요!'
            },
            {
              id: 'u7-l1-q2',
              type: 'tile_order',
              grammarTag: '음료 주문',
              prompt: '"라지 사이즈 아메리카노 하나 주시겠어요?"를 조합하세요.',
              stem: '라지 아메리카노 하나 주세요.',
              audioText: 'Can I get a large Americano?',
              pronunciation: '캔 아이 겟 어 라지 아메리카노',
              answer: ['Can', 'I', 'get', 'a', 'large', 'Americano?'],
              distractors: ['want', 'to'],
              explanation: '주문할 때는 "Can I get a + [사이즈] + [음료]?"가 가장 원어민다운 자연스러운 표현입니다.'
            },
            {
              id: 'u7-l1-q3',
              type: 'choice',
              grammarTag: '커스텀 요청',
              prompt: '"얼음 적게 넣어주세요"를 영어로 말할 때 맞는 표현은?',
              stem: '얼음은 조금만 넣어주세요.',
              audioText: 'Light ice, please.',
              pronunciation: '라이트 아이스, 플리즈',
              options: ['Light ice, please.', 'Heavy ice, please.', 'Cold ice, please.', 'Many ice, please.'],
              answerIndex: 0,
              explanation: '음료에서 "적게"는 light 또는 less를 씁니다 (Light ice = 얼음 적게, No ice = 얼음 빼고).'
            },
            {
              id: 'u7-l1-q4',
              type: 'listening',
              grammarTag: '주문 확인',
              prompt: '직원이 마지막으로 물어보는 말의 뜻은?',
              stem: '직원의 말 듣기',
              audioText: 'Anything else for you today?',
              pronunciation: '애니씽 엘스 포 유 투데이',
              options: ['더 필요한 거 있으신가요?', '이름이 어떻게 되시나요?', '영수증 필요하신가요?', '어디서 오셨나요?'],
              answerIndex: 0,
              explanation: '"Anything else?"는 "더 주문하실 거 있나요?"라는 단골 멘트입니다. 없으면 "No, that’s all. Thank you!"라고 답하세요.'
            },
            {
              id: 'u7-l1-q5',
              type: 'speaking',
              grammarTag: '주문 스피킹',
              prompt: '실제 카페에서 주문하듯 자연스럽게 말해 보세요.',
              stem: 'Can I get a medium iced coffee to go, please?',
              meaning: '미디엄 아이스 커피 한 잔 포장해 주세요.',
              audioText: 'Can I get a medium iced coffee to go, please?',
              pronunciation: '캔 아이 겟 어 미디엄 아이스드 커피 투 고 플리즈',
              targetPhrase: 'can i get a medium iced coffee to go please',
              explanation: '사이즈, 온도, 음료, 포장 여부를 한 문장에 깔끔하게 담는 연습입니다.'
            }
          ]
        },
        {
          id: 'u7-l2',
          title: '레스토랑 입장, 메뉴 주문 & 추천받기',
          subtitle: 'Table for two / What do you recommend? / 알레르기',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '캐나다 식당에 들어가면 빈 자리에 막 앉지 않고 입구(Host stand)에서 안내를 기다립니다. 인원수를 말할 땐 "Table for + 숫자"!',
            patterns: [
              { en: 'Table for two, please.', pron: '테이블 포 투 플리즈', ko: '두 명 자리 부탁합니다.', tip: '혼자면 "Table for one" 또는 "Just one"!' },
              { en: 'What do you recommend?', pron: '왓 두 유 레코멘드', ko: '어떤 메뉴를 추천하시나요?', tip: '메뉴판이 어려울 때 쓰는 최고의 질문!' },
              { en: 'I’m ready to order.', pron: '아임 레디 투 오더', ko: '주문할 준비 됐어요.', tip: '서버가 "Ready to order?"라고 물으면 "Yes!"' }
            ]
          },
          questions: [
            {
              id: 'u7-l2-q1',
              type: 'choice',
              grammarTag: '식당 입장',
              prompt: '식당에 3명이 들어가서 자리를 요청할 때 알맞은 말은?',
              stem: '세 명 자리 있나요?',
              audioText: 'A table for three, please.',
              pronunciation: '어 테이블 포 쓰리 플리즈',
              options: ['A table for three, please.', 'Three tables, please.', 'We are three tables.', 'Seat three people me.'],
              answerIndex: 0,
              explanation: '3명이 앉을 테이블 1개이므로 "A table for three"라고 말합니다.'
            },
            {
              id: 'u7-l2-q2',
              type: 'tile_order',
              grammarTag: '메뉴 추천',
              prompt: '"무엇을 추천하시나요?"를 조합하세요.',
              stem: '추천 메뉴가 뭐예요?',
              audioText: 'What do you recommend?',
              pronunciation: '왓 두 유 레코멘드',
              answer: ['What', 'do', 'you', 'recommend?'],
              distractors: ['are', 'want'],
              explanation: 'recommend(추천하다)를 써서 "What do you recommend?"라고 물어보면 인기 메뉴를 짚어줍니다.'
            },
            {
              id: 'u7-l2-q3',
              type: 'listening',
              grammarTag: '서버 질문 듣기',
              prompt: '식사 중간에 서버가 와서 이렇게 물어봤을 때 알맞은 대답은?',
              stem: '서버의 말 듣기',
              audioText: 'How is everything tasting so far?',
              pronunciation: '하우 이즈 에브리씽 테이스팅 소 파',
              options: [
                'Everything is delicious, thank you!',
                'Check, please.',
                'Table for two, please.',
                'I don’t have a menu.'
              ],
              answerIndex: 0,
              explanation: '북미 식당 서버들은 식사 중에 "음식 괜찮으세요?"(How is everything?)라고 자주 확인합니다. 문제없으면 "Everything is great/delicious!"라고 웃으며 답하세요.'
            },
            {
              id: 'u7-l2-q4',
              type: 'type_input',
              grammarTag: '식당 어휘',
              prompt: '"남은 음식을 포장할 용기(박스)"를 달라고 할 때 빈칸을 채우세요.',
              stem: 'Can I get a ___ for this?',
              audioText: 'Can I get a box for this?',
              pronunciation: '캔 아이 겟 어 박스 포 디스',
              acceptedAnswers: ['box', 'to-go box', 'container'],
              hint: 'b _ x (3글자)',
              explanation: '캐나다 식당은 양이 많아서 남은 음식을 싸달라고 할 때 "Can I get a box?" 또는 "Can I get a to-go box?"라고 편하게 요청하면 됩니다.'
            }
          ]
        },
        {
          id: 'u7-l3',
          title: '계산하기(Check) & 캐나다 팁(Tip) 문화',
          subtitle: '계산서 요청, 더치페이, 카드 단말기 팁 선택',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '캐나다 식당에서는 테이블에서 결제합니다! 서버에게 "Check, please(계산서 주세요)"라고 말하면 카드 단말기를 자리로 가져다줍니다.',
            patterns: [
              { en: 'Can we have the check, please?', pron: '캔 위 해브 더 체크 플리즈', ko: '계산서 좀 주시겠어요?', tip: '캐나다에선 check 또는 bill 둘 다 씁니다.' },
              { en: 'Could we split the bill?', pron: '쿠드 위 스플릿 더 빌', ko: '각자 나눠서 계산할 수 있을까요?', tip: 'split the bill = 더치페이(나눠 내기)!' },
              { en: 'Keep the change.', pron: '킵 더 체인지', ko: '거스름돈은 가지세요.', tip: '현금으로 팁을 포함해 냈을 때!' }
            ],
            cultureTip: '팁 문화: 테이블 서빙이 있는 식당은 보통 세전/세후 금액의 15%~18% 정도를 팁으로 냅니다(단말기에 15% / 18% / 20% 버튼이 떠요). 포장(To-go)이나 패스트푸드·카페 카운터는 팁을 안 내거나(No tip) 원할 때만 소액($1 등) 냅니다!'
          },
          questions: [
            {
              id: 'u7-l3-q1',
              type: 'choice',
              grammarTag: '식당 계산',
              prompt: '식사를 마치고 계산서를 요청할 때 가장 자연스러운 말은?',
              stem: '계산서 좀 주시겠어요?',
              audioText: 'Can we have the bill, please?',
              pronunciation: '캔 위 해브 더 빌 플리즈',
              options: [
                'Can we have the bill, please?',
                'How much is my table?',
                'Give me money, please.',
                'Can I eat the check?'
              ],
              answerIndex: 0,
              explanation: '캐나다에서는 계산서를 check 또는 bill이라고 합니다.'
            },
            {
              id: 'u7-l3-q2',
              type: 'tile_order',
              grammarTag: '더치페이',
              prompt: '"각자 따로 계산해도 될까요?"를 조합하세요.',
              stem: '따로 계산할 수 있나요?',
              audioText: 'Can we pay separately?',
              pronunciation: '캔 위 페이 세퍼릿리',
              answer: ['Can', 'we', 'pay', 'separately?'],
              distractors: ['together', 'are'],
              explanation: 'separately는 "각자 따로"라는 뜻입니다. "split the bill"도 같은 의미로 자주 씁니다.'
            },
            {
              id: 'u7-l3-q3',
              type: 'listening',
              grammarTag: '계산대 듣기',
              prompt: '단말기를 건네며 직원이 하는 말의 뜻은?',
              stem: '직원 말 듣기',
              audioText: 'Would you like a copy of your receipt?',
              pronunciation: '우드 유 라이크 어 카피 오브 유어 리싯',
              options: [
                '영수증 사본이 필요하신가요?',
                '현금으로 내시겠어요?',
                '팁은 몇 퍼센트인가요?',
                '카드를 다시 꽂아주세요.'
              ],
              answerIndex: 0,
              explanation: '결제 후 직원이 항상 묻는 질문입니다. 필요하면 "Yes, please", 필요 없으면 "No, I’m good. Thanks!"라고 답하세요.'
            },
            {
              id: 'u7-l3-q4',
              type: 'speaking',
              grammarTag: '말하기 연습',
              prompt: '계산 후 영수증 사양하고 감사 인사하기!',
              stem: 'No receipt, thanks. Have a good day!',
              meaning: '영수증 괜찮습니다, 감사합니다. 좋은 하루 보내세요!',
              audioText: 'No receipt, thanks. Have a good day!',
              pronunciation: '노우 리싯, 땡스. 해브 어 굿 데이',
              targetPhrase: 'no receipt thanks have a good day',
              explanation: '캐나다 사람들은 헤어질 때 "Have a good one / Have a good day!"라고 인사하는 걸 좋아합니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u8',
      title: '쇼핑·호텔·약국/응급 상황',
      description: '사이즈 찾기, 세금 포함가 이해, 호텔 체크인, 아플 때 대처하기',
      icon: '🛍️',
      lessons: [
        {
          id: 'u8-l1',
          title: '쇼핑 & 마트 계산대',
          subtitle: 'Just looking / 입어보기 / 세금·교환 묻기',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '옷가게 직원이 "How can I help you?"하고 다가올 때 아직 구경 중이라면 "I’m just looking, thank you!"라고 말하면 부담 없이 구경할 수 있어요.',
            patterns: [
              { en: 'I’m just looking, thank you.', pron: '아임 저스트 루킹 땡큐', ko: '그냥 둘러보는 중이에요, 감사합니다.', tip: '직원 응대가 부담스러울 때 만능 방어 문장!' },
              { en: 'Can I try this on?', pron: '캔 아이 트라이 디스 온', ko: '이거 입어봐도 될까요?', tip: 'try on = 입어보다 / 신어보다' },
              { en: 'Do you have a bigger size?', pron: '두 유 해브 어 비거 사이즈', ko: '더 큰 사이즈 있나요?', tip: '더 작은 건 smaller size!' }
            ],
            cultureTip: 'BC주(밴쿠버)는 가격표에 세금(GST 5% + PST 7% = 총 12%, 일부 품목 제외)이 빠져 있습니다! 계산대에서 12%가 붙어도 당황하지 마세요.'
          },
          questions: [
            {
              id: 'u8-l1-q1',
              type: 'choice',
              grammarTag: '쇼핑 필수',
              prompt: '옷가게 직원이 다가와 도와줄 게 있는지 물었을 때 "그냥 구경만 하는 거예요"라고 답하려면?',
              stem: '그냥 둘러보는 중이에요.',
              audioText: 'I’m just looking, thanks.',
              pronunciation: '아임 저스트 루킹, 땡스',
              options: ['I’m just looking, thanks.', 'I’m not buying.', 'Go away, please.', 'I want to try on.'],
              answerIndex: 0,
              explanation: '"I’m just looking."은 쇼핑할 때 가장 정중하고 자연스러운 표현입니다.'
            },
            {
              id: 'u8-l1-q2',
              type: 'tile_order',
              grammarTag: '사이즈 묻기',
              prompt: '"더 작은 사이즈가 있나요?"를 조합하세요.',
              stem: '더 작은 사이즈 있나요?',
              audioText: 'Do you have a smaller size?',
              pronunciation: '두 유 해브 어 스몰러 사이즈',
              answer: ['Do', 'you', 'have', 'a', 'smaller', 'size?'],
              distractors: ['bigger', 'is'],
              explanation: 'small(작은) → smaller(더 작은), big(큰) → bigger(더 큰)을 씁니다.'
            },
            {
              id: 'u8-l1-q3',
              type: 'listening',
              grammarTag: '듣기 훈련',
              prompt: '가게 직원의 안내를 듣고 뜻으로 알맞은 것은?',
              stem: '직원 말 듣기',
              audioText: 'The fitting rooms are in the back.',
              pronunciation: '더 피팅 룸즈 아 인 더 백',
              options: ['탈의실은 안쪽(뒤쪽)에 있습니다.', '계산대는 입구 쪽에 있습니다.', '이 상품은 세일 중입니다.', '환불은 7일 이내만 가능합니다.'],
              answerIndex: 0,
              explanation: 'fitting room은 탈의실(입어보는 방)이고, in the back은 뒤쪽/안쪽입니다.'
            },
            {
              id: 'u8-l1-q4',
              type: 'type_input',
              grammarTag: '구동사 쓰기',
              prompt: '"이것을 입어봐도 될까요?"의 빈칸을 채우세요.',
              stem: 'Can I ___ this on?',
              audioText: 'Can I try this on?',
              pronunciation: '캔 아이 트라이 디스 온',
              acceptedAnswers: ['try'],
              hint: 't _ y',
              explanation: '옷이나 신발을 착용해 보는 것은 "try ~ on"이라고 합니다.'
            }
          ]
        },
        {
          id: 'u8-l2',
          title: '호텔 체크인·요청 & 응급/약국 표현',
          subtitle: '짐 보관, 수건 요청, 두통/감기약 사기',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '체크인 전후로 짐을 맡기거나(store luggage), 방에 필요한 걸 요청하고, 아플 때 약국(Shoppers Drug Mart / London Drugs 등)에서 증상을 말하는 법을 배웁니다.',
            patterns: [
              { en: 'Can I leave my luggage here?', pron: '캔 아이 리브 마이 러기지 히어', ko: '여기 짐을 좀 맡길 수 있나요?', tip: '체크인 전 / 체크아웃 후 필수!' },
              { en: 'What time is check-out?', pron: '왓 타임 이즈 체크아웃', ko: '체크아웃은 몇 시인가요?', tip: '보통 11시나 12시입니다.' },
              { en: 'I have a headache.', pron: '아이 해브 어 헤드에이크', ko: '머리가 아파요.', tip: 'stomachache(복통), fever(열), cold(감기)' }
            ]
          },
          questions: [
            {
              id: 'u8-l2-q1',
              type: 'choice',
              grammarTag: '호텔 회화',
              prompt: '체크아웃 후 비행기 시간까지 호텔 프론트에 짐을 맡기려 할 때 알맞은 문장은?',
              stem: '제 짐을 여기에 맡겨도 될까요?',
              audioText: 'Can I leave my luggage here?',
              pronunciation: '캔 아이 리브 마이 러기지 히어',
              options: [
                'Can I leave my luggage here?',
                'Can I sell my luggage here?',
                'Where is my hotel check-out?',
                'I don’t need my luggage.'
              ],
              answerIndex: 0,
              explanation: 'leave는 "두고 가다/맡기다"라는 뜻으로 호텔에서 아주 유용합니다.'
            },
            {
              id: 'u8-l2-q2',
              type: 'tile_order',
              grammarTag: '증상 말하기',
              prompt: '"감기약 좀 구할 수 있을까요?"를 조합하세요.',
              stem: '감기약 좀 살 수 있나요?',
              audioText: 'Can I get medicine for a cold?',
              pronunciation: '캔 아이 겟 메디슨 포 어 콜드',
              answer: ['Can', 'I', 'get', 'medicine', 'for', 'a', 'cold?'],
              distractors: ['hot', 'have'],
              explanation: 'medicine for + 증상 = ~에 듣는 약입니다.'
            },
            {
              id: 'u8-l2-q3',
              type: 'listening',
              grammarTag: '호텔 안내 듣기',
              prompt: '프론트 직원의 말을 듣고 알맞은 내용을 고르세요.',
              stem: '직원 안내 듣기',
              audioText: 'Breakfast is served from seven to ten.',
              pronunciation: '브렉퍼스트 이즈 서브드 프롬 세븐 투 텐',
              options: [
                '조식은 7시부터 10시까지 제공됩니다.',
                '체크아웃은 오전 10시까지입니다.',
                '와이파이 비밀번호는 710번입니다.',
                '룸서비스는 밤 10시에 끝납니다.'
              ],
              answerIndex: 0,
              explanation: '"from A to B"는 "A부터 B까지"입니다.'
            },
            {
              id: 'u8-l2-q4',
              type: 'speaking',
              grammarTag: '긴급 말하기',
              prompt: '아프거나 도움이 급할 때 쓸 수 있는 문장을 말해 보세요.',
              stem: 'I don’t feel well. I need a doctor.',
              meaning: '몸이 안 좋아요. 의사가 필요해요.',
              audioText: 'I don’t feel well. I need a doctor.',
              pronunciation: '아이 돈트 필 웰. 아이 니드 어 닥터',
              targetPhrase: 'i dont feel well i need a doctor',
              explanation: '위급할 땐 길게 설명할 필요 없이 "I don’t feel well."이라고만 말해도 주변에서 도와줍니다.'
            }
          ]
        }
      ]
    }
  ]
};
