export const STAGE_3 = {
  id: 'stage-3',
  number: 3,
  title: 'Stage 3. 초중급 문법 & 회화 확장',
  subtitle: '과거·미래 시제, 정중한 조동사, 비교·접속사로 내 생각을 길게 말하기',
  toeicBand: '450 → 600점 수준',
  badge: '🚀',
  color: '#A855F7',
  units: [
    {
      id: 'u9',
      title: '과거형·미래형으로 경험과 계획 말하기',
      description: '어제 한 일(did, went, saw)과 앞으로 할 일(will, going to) 자연스럽게 구분하기',
      icon: '⏳',
      lessons: [
        {
          id: 'u9-l1',
          title: '과거형 핵심: was/were, did, went, saw',
          subtitle: '어제 다녀온 곳과 좋았던 경험 말하기',
          xp: 20,
          vancouverTag: false,
          guide: {
            summary: '과거 이야기는 동사만 과거형으로 바꾸면 됩니다. 일반동사 질문/부정은 Do 대신 Did / didn’t를 쓰며, 뒤의 동사는 원래 모습(원형)으로 돌려놓습니다!',
            patterns: [
              { en: 'I went to Capilano Bridge yesterday.', pron: '아이 웬트 투 카필라노 브릿지 예스터데이', ko: '어제 카필라노 다리에 갔어요.', tip: 'go의 과거는 went!' },
              { en: 'It was amazing!', pron: '잇 워즈 어메이징', ko: '정말 멋졌어요!', tip: 'is의 과거는 was, are의 과거는 were' },
              { en: 'Did you enjoy your trip?', pron: '디드 유 인조이 유어 트립', ko: '여행 즐거우셨나요?', tip: 'Did가 나왔으니 enjoy는 원형 그대로!' }
            ]
          },
          questions: [
            {
              id: 'u9-l1-q1',
              type: 'choice',
              grammarTag: '과거 의문문',
              prompt: '"어제 잘 주무셨나요?"를 문법에 맞게 고른 것은?',
              stem: '어젯밤에 잘 잤나요?',
              audioText: 'Did you sleep well last night?',
              pronunciation: '디드 유 슬립 웰 라스트 나잇',
              options: [
                'Did you sleep well last night?',
                'Did you slept well last night?',
                'Were you sleep well last night?',
                'Do you slept well last night?'
              ],
              answerIndex: 0,
              explanation: '질문 맨 앞에 Did를 썼으면 뒤의 동사는 반드시 원형(sleep)을 써야 합니다! (토익 Part 5에서도 핵심)'
            },
            {
              id: 'u9-l1-q2',
              type: 'tile_order',
              grammarTag: '불규칙 과거',
              prompt: '"우리는 맛있는 초밥을 먹었어요"를 조합하세요.',
              stem: '우리는 맛있는 스시를 먹었어요.',
              audioText: 'We had delicious sushi.',
              pronunciation: '위 해드 딜리셔스 스시',
              answer: ['We', 'had', 'delicious', 'sushi.'],
              distractors: ['have', 'were'],
              explanation: '먹다(have/eat)의 과거형은 had 또는 ate입니다.'
            },
            {
              id: 'u9-l1-q3',
              type: 'type_input',
              grammarTag: '과거형 쓰기',
              prompt: 'go(가다)의 과거형을 입력하세요.',
              stem: 'I ___ to the museum two days ago.',
              audioText: 'I went to the museum two days ago.',
              pronunciation: '아이 웬트 투 더 뮤지엄 투 데이즈 어고',
              acceptedAnswers: ['went'],
              hint: 'w _ _ t',
              explanation: 'go - went - gone은 가장 많이 쓰는 불규칙 동사입니다.'
            },
            {
              id: 'u9-l1-q4',
              type: 'listening',
              grammarTag: '과거 듣기',
              prompt: '음성을 듣고 알맞은 뜻을 고르세요.',
              stem: '원어민 말 듣기',
              audioText: 'I didn’t see the email.',
              pronunciation: '아이 디든트 씨 디 이메일',
              options: [
                '그 이메일을 못 봤어요.',
                '그 이메일을 안 보냈어요.',
                '이메일을 방금 읽었어요.',
                '이메일 주소를 몰라요.'
              ],
              answerIndex: 0,
              explanation: 'didn’t see는 "보지 못했다"라는 과거 부정 표현입니다.'
            }
          ]
        },
        {
          id: 'u9-l2',
          title: '미래 표현: will vs be going to',
          subtitle: '이미 정한 계획과 즉석 결정 말하기',
          xp: 20,
          vancouverTag: false,
          guide: {
            summary: 'will은 지금 막 결정한 일이나 단순 미래에, be going to는 이미 계획해 둔 일("~할 예정이다")에 주로 씁니다. 둘 다 뒤에는 동사원형이 옵니다.',
            patterns: [
              { en: 'I’m going to visit Victoria tomorrow.', pron: '아임 고잉 투 비짓 빅토리아 투모로우', ko: '내일 빅토리아에 방문할 예정이에요.', tip: '미리 잡힌 여행 계획 = going to!' },
              { en: 'I will check my schedule.', pron: '아이 윌 체크 마이 스케줄', ko: '일정을 확인해 볼게요.', tip: '대화 중 즉석에서 "~할게요" = will!' }
            ]
          },
          questions: [
            {
              id: 'u9-l2-q1',
              type: 'choice',
              grammarTag: '미래 시제',
              prompt: '빈칸에 알맞은 형태를 고르세요.',
              stem: 'She is going to ___ a meeting at 3 P.M.',
              audioText: 'She is going to attend a meeting at 3 P.M.',
              pronunciation: '쉬 이즈 고잉 투 어텐드 어 미팅 앳 쓰리 피엠',
              options: ['attend', 'attends', 'attending', 'attended'],
              answerIndex: 0,
              explanation: 'be going to 뒤에는 항상 동사원형(attend)이 옵니다.'
            },
            {
              id: 'u9-l2-q2',
              type: 'tile_order',
              grammarTag: '미래 계획',
              prompt: '"저는 곧 다시 돌아올 거예요"를 조합하세요.',
              stem: '곧 다시 올게요.',
              audioText: 'I will be back soon.',
              pronunciation: '아이 윌 비 백 순',
              answer: ['I', 'will', 'be', 'back', 'soon.'],
              distractors: ['am', 'going'],
              explanation: 'will 뒤에는 is/am이 아니라 원형인 be를 씁니다.'
            },
            {
              id: 'u9-l2-q3',
              type: 'type_input',
              grammarTag: '미래 부정',
              prompt: 'will not의 줄임말을 입력하세요. (비가 오지 않을 거예요)',
              stem: 'It ___ rain tomorrow.',
              audioText: 'It won’t rain tomorrow.',
              pronunciation: '잇 원트 레인 투모로우',
              acceptedAnswers: ["won't", 'won’t', 'will not'],
              hint: "w _ _ ' t",
              explanation: 'will not의 줄임말은 willn’t가 아니라 won’t(원트)입니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u10',
      title: '조동사로 정중하게 요청하고 조언하기',
      description: 'Could you / Would you like / Should / Have to로 격식과 배려 더하기',
      icon: '🎩',
      lessons: [
        {
          id: 'u10-l1',
          title: 'Could you / Would you like 완벽 구분',
          subtitle: '상대에게 정중히 부탁하기 vs 제안하기',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '"Could you + 동사?"는 "~해 주시겠어요?"(부탁), "Would you like + 명사 / to 동사?"는 "~하시겠어요?"(상대에게 권할 때)입니다.',
            patterns: [
              { en: 'Could you take a picture of us?', pron: '쿠드 유 테이크 어 픽쳐 오브 어스', ko: '저희 사진 좀 찍어주시겠어요?', tip: '여행 중 사진 부탁할 때 1등 표현!' },
              { en: 'Would you like some water?', pron: '우드 유 라이크 썸 워터', ko: '물 좀 드시겠어요?', tip: '직원이 손님에게 권할 때 매우 자주 써요.' },
              { en: 'I would like a window seat.', pron: '아이 우드 라이크 어 윈도우 싯', ko: '창가 좌석을 원합니다.', tip: 'I want보다 훨씬 공손한 표현: I’d like ~!' }
            ]
          },
          questions: [
            {
              id: 'u10-l1-q1',
              type: 'choice',
              grammarTag: '여행 사진 부탁',
              prompt: '관광지에서 지나가는 사람에게 사진 촬영을 부탁할 때 알맞은 표현은?',
              stem: '사진 좀 찍어주시겠어요?',
              audioText: 'Could you take a picture for us?',
              pronunciation: '쿠드 유 테이크 어 픽쳐 포 어스',
              options: [
                'Could you take a picture for us?',
                'Would you like a picture?',
                'Do you have my picture?',
                'Could I give a picture?'
              ],
              answerIndex: 0,
              explanation: '"사진을 찍다"는 take a picture(photo)를 씁니다.'
            },
            {
              id: 'u10-l1-q2',
              type: 'listening',
              grammarTag: '제안 알아듣기',
              prompt: '상대방의 제안을 듣고 거절할 때 알맞은 답은?',
              stem: '직원의 말 듣기',
              audioText: 'Would you like a bag for that?',
              pronunciation: '우드 유 라이크 어 백 포 댓',
              options: [
                'No, I’m okay. Thank you!',
                'Yes, I like bags.',
                'It is two dollars.',
                'I went there yesterday.'
              ],
              answerIndex: 0,
              explanation: '"Would you like ~?"에 정중히 거절할 땐 "No, thank you." 또는 "No, I’m good/okay, thanks."라고 합니다.'
            },
            {
              id: 'u10-l1-q3',
              type: 'tile_order',
              grammarTag: '정중한 주문',
              prompt: '"따뜻한 차 한 잔 부탁드립니다(원합니다)"를 조합하세요.',
              stem: '따뜻한 차를 마시고 싶습니다.',
              audioText: 'I would like a hot tea.',
              pronunciation: '아이 우드 라이크 어 핫 티',
              answer: ['I', 'would', 'like', 'a', 'hot', 'tea.'],
              distractors: ['want', 'to'],
              explanation: '"I would like(I’d like) + 명사"는 want의 아주 격식 있고 부드러운 표현입니다.'
            },
            {
              id: 'u10-l1-q4',
              type: 'speaking',
              grammarTag: '말하기 연습',
              prompt: '밴쿠버 명소 앞에서 사진 부탁하기!',
              stem: 'Excuse me, could you take a picture of us?',
              meaning: '실례합니다, 저희 사진 좀 찍어주시겠어요?',
              audioText: 'Excuse me, could you take a picture of us?',
              pronunciation: '익스큐즈 미, 쿠드 유 테이크 어 픽쳐 오브 어스',
              targetPhrase: 'excuse me could you take a picture of us',
              explanation: '미소와 함께 휴대폰을 건네며 말해 보세요!'
            }
          ]
        },
        {
          id: 'u10-l2',
          title: 'should & have to: 조언과 의무',
          subtitle: '~하는 게 좋겠어요 / ~해야 해요 (토익 단골)',
          xp: 20,
          vancouverTag: false,
          guide: {
            summary: 'should는 "~하는 게 좋다/해야 한다(조언)", have to / must는 "~해야 한다(의무)". 반대로 don’t have to는 "할 필요 없다"입니다(금지가 아님에 주의!).',
            patterns: [
              { en: 'You should bring an umbrella.', pron: '유 슈드 브링 언 엄브렐라', ko: '우산을 챙기는 게 좋을 거예요.', tip: '상대에게 추천·조언할 때!' },
              { en: 'I have to leave early.', pron: '아이 해브 투 리브 얼리', ko: '일찍 출발해야 해요.', tip: 'have to 뒤엔 동사원형!' },
              { en: 'You don’t have to wait.', pron: '유 돈트 해브 투 웨이트', ko: '기다리실 필요 없어요.', tip: 'don’t have to = ~할 필요 없다!' }
            ]
          },
          questions: [
            {
              id: 'u10-l2-q1',
              type: 'choice',
              grammarTag: '조동사 의미 구분',
              prompt: '"서두르실 필요는 없어요"를 영어로 바르게 옮긴 것은?',
              stem: '서두를 필요 없어요.',
              audioText: 'You don’t have to hurry.',
              pronunciation: '유 돈트 해브 투 허리',
              options: [
                'You don’t have to hurry.',
                'You must not hurry.',
                'You should hurry.',
                'You didn’t hurry.'
              ],
              answerIndex: 0,
              explanation: 'must not은 "~하면 안 된다(금지)", don’t have to는 "~할 필요가 없다(불필요)"입니다. 토익 단골 함정!'
            },
            {
              id: 'u10-l2-q2',
              type: 'tile_order',
              grammarTag: '조언 문장',
              prompt: '"미리 예약하는 편이 좋겠어요"를 조합하세요.',
              stem: '미리 예약해야 할 거예요.',
              audioText: 'We should book in advance.',
              pronunciation: '위 슈드 북 인 어드밴스',
              answer: ['We', 'should', 'book', 'in', 'advance.'],
              distractors: ['to', 'before'],
              explanation: 'book(동사로 예약하다), in advance(미리/사전에)는 회화와 토익 모두 필수 표현입니다!'
            },
            {
              id: 'u10-l2-q3',
              type: 'type_input',
              grammarTag: '의무 표현',
              prompt: '"해야 한다"라는 뜻의 단어를 입력하세요. (he/she가 아니라 I 주어)',
              stem: 'I ___ to finish this report today.',
              audioText: 'I have to finish this report today.',
              pronunciation: '아이 해브 투 피니쉬 디스 리포트 투데이',
              acceptedAnswers: ['have', 'need'],
              hint: 'h _ _ e',
              explanation: 'have to와 need to 모두 "~해야 한다/할 필요가 있다"로 쓰입니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u11',
      title: '비교급·전치사·접속사로 문장 늘리기',
      description: 'because, when, although, in/on/at, 비교 표현으로 초급 탈출',
      icon: '🔗',
      lessons: [
        {
          id: 'u11-l1',
          title: '이유와 조건 연결하기 (because, if, when)',
          subtitle: '두 문장을 하나로 묶어 논리적으로 말하기',
          xp: 20,
          vancouverTag: false,
          guide: {
            summary: '짧은 문장 두 개 사이에 because(왜냐하면), when(~할 때), if(만약 ~라면)만 넣어도 중급자처럼 말할 수 있습니다.',
            patterns: [
              { en: 'I stayed inside because it rained.', pron: '아이 스테이드 인사이드 비커즈 잇 레인드', ko: '비가 와서 실내에 있었어요.', tip: 'because 뒤에는 "주어 + 동사" 완전한 문장!' },
              { en: 'Call me when you arrive.', pron: '콜 미 웬 유 어라이브', ko: '도착하면 전화해 주세요.', tip: 'when/if 절 안에서는 미래라도 현재형(arrive)을 씁니다! (토익 1순위 문법)' }
            ]
          },
          questions: [
            {
              id: 'u11-l1-q1',
              type: 'choice',
              grammarTag: '토익 핵심 시제',
              prompt: '빈칸에 알맞은 동사 형태는? (시간/조건 부사절)',
              stem: 'Please text me when you ___ at the station.',
              audioText: 'Please text me when you arrive at the station.',
              pronunciation: '플리즈 텍스트 미 웬 유 어라이브 앳 더 스테이션',
              options: ['arrive', 'will arrive', 'arriving', 'to arrive'],
              answerIndex: 0,
              explanation: 'when(~할 때)이나 if(만약 ~라면)가 이끄는 절에서는 미래의 일이라도 will을 쓰지 않고 현재형(arrive)을 씁니다!'
            },
            {
              id: 'u11-l1-q2',
              type: 'tile_order',
              grammarTag: '이유 말하기',
              prompt: '"교통체증 때문에 늦었어요"를 조합하세요.',
              stem: '차가 막혀서 늦었어요.',
              audioText: 'I was late because of the traffic.',
              pronunciation: '아이 워즈 레이트 비커즈 오브 더 트래픽',
              answer: ['I', 'was', 'late', 'because', 'of', 'the', 'traffic.'],
              distractors: ['am', 'for'],
              explanation: 'because 뒤엔 문장, because of 뒤엔 명사(the traffic)가 옵니다. (토익 Part 5 최빈출 포인트!)'
            },
            {
              id: 'u11-l1-q3',
              type: 'choice',
              grammarTag: '접속사 vs 전치사',
              prompt: '빈칸에 알맞은 것을 고르세요.',
              stem: '___ the bad weather, the ferry departed on time.',
              audioText: 'Despite the bad weather, the ferry departed on time.',
              pronunciation: '디스파이트 더 배드 웨더, 더 페리 디파티드 온 타임',
              options: ['Despite', 'Although', 'Because', 'When'],
              answerIndex: 0,
              explanation: 'the bad weather는 동사가 없는 명사구이므로 전치사 Despite(~에도 불구하고)가 정답입니다. Although 뒤에는 주어+동사가 와야 합니다.'
            }
          ]
        },
        {
          id: 'u11-l2',
          title: '비교급과 최상급 (better, cheaper, the best)',
          subtitle: '더 좋은 것, 가장 인기 있는 것 고르기',
          xp: 20,
          vancouverTag: false,
          guide: {
            summary: '짧은 형용사는 -er / -est (cheaper, the cheapest), 긴 형용사는 more / the most (more comfortable, the most popular)를 씁니다. 불규칙 good → better → best!',
            patterns: [
              { en: 'The train is faster than the bus.', pron: '더 트레인 이즈 패스터 댄 더 버스', ko: '기차가 버스보다 더 빨라요.', tip: '비교 대상 앞엔 than(~보다)!' },
              { en: 'Which one is better?', pron: '위치 원 이즈 베터', ko: '어느 쪽이 더 좋나요?', tip: '둘 중 선택할 때 유용!' }
            ]
          },
          questions: [
            {
              id: 'u11-l2-q1',
              type: 'choice',
              grammarTag: '비교급',
              prompt: '빈칸에 알맞은 단어는?',
              stem: 'This hotel is ___ expensive than the other one.',
              audioText: 'This hotel is more expensive than the other one.',
              pronunciation: '디스 호텔 이즈 모어 익스펜시브 댄 디 아더 원',
              options: ['more', 'much', 'most', 'very'],
              answerIndex: 0,
              explanation: 'expensive처럼 긴 단어의 비교급은 "more + 형용사 + than"으로 만듭니다.'
            },
            {
              id: 'u11-l2-q2',
              type: 'type_input',
              grammarTag: '불규칙 최상급',
              prompt: 'good(좋은)의 최상급("가장 좋은")을 입력하세요.',
              stem: 'This is the ___ coffee in Vancouver.',
              audioText: 'This is the best coffee in Vancouver.',
              pronunciation: '디스 이즈 더 베스트 커피 인 밴쿠버',
              acceptedAnswers: ['best'],
              hint: 'b _ _ t',
              explanation: 'good - better - best 순으로 변합니다.'
            },
            {
              id: 'u11-l2-q3',
              type: 'tile_order',
              grammarTag: '비교 문장',
              prompt: '"이것보다 더 싼 거 있나요?"를 조합하세요.',
              stem: '더 저렴한 게 있나요?',
              audioText: 'Do you have anything cheaper?',
              pronunciation: '두 유 해브 애니씽 치퍼',
              answer: ['Do', 'you', 'have', 'anything', 'cheaper?'],
              distractors: ['more', 'than'],
              explanation: '-thing(anything, something)을 꾸며주는 형용사는 뒤에서 꾸며줍니다: anything cheaper!'
            }
          ]
        }
      ]
    },
    {
      id: 'u12',
      title: '실전 스몰토크 & 전화/예약 영어',
      description: '캐나다 사람들의 친근한 스몰토크 받아치고 전화 예약하기',
      icon: '💬',
      lessons: [
        {
          id: 'u12-l1',
          title: '캐나다 스몰토크 마스터하기',
          subtitle: 'How’s it going? / 날씨·여행 감상 자연스럽게 답하기',
          xp: 20,
          vancouverTag: true,
          guide: {
            summary: '밴쿠버에서는 엘리베이터, 카페 줄, 마트 계산대에서 "How’s your day going?" 같은 짧은 인사를 자주 건넵니다. 길게 말할 필요 없이 "Pretty good, thanks! How about you?"만 해도 완벽한 스몰토크가 됩니다.',
            patterns: [
              { en: 'Pretty good, how about you?', pron: '프리티 굿, 하우 어바웃 유', ko: '꽤 좋아요, 당신은요?', tip: 'How are you?에 늘 I’m fine보다 훨씬 자연스러운 답!' },
              { en: 'It’s my first time in Vancouver.', pron: '잇츠 마이 퍼스트 타임 인 밴쿠버', ko: '밴쿠버는 이번이 처음이에요.', tip: '이 말을 하면 현지인이 맛집·명소를 추천해 주기도 해요!' }
            ]
          },
          questions: [
            {
              id: 'u12-l1-q1',
              type: 'listening',
              grammarTag: '스몰토크 듣기',
              prompt: '계산대 직원의 인사에 대한 가장 자연스러운 응답은?',
              stem: '직원 인사 듣기',
              audioText: 'Hi there! How is your day going so far?',
              pronunciation: '하이 데어! 하우 이즈 유어 데이 고잉 소 파',
              options: [
                'Going great, thanks! How about you?',
                'I am from Korea.',
                'It is twenty dollars.',
                'Yes, I have a passport.'
              ],
              answerIndex: 0,
              explanation: '"오늘 하루 잘 보내고 계세요?"라는 가벼운 인사입니다. "Great, thanks! How about you?"로 되받아치면 됩니다.'
            },
            {
              id: 'u12-l1-q2',
              type: 'tile_order',
              grammarTag: '스몰토크',
              prompt: '"밴쿠버는 이번이 처음이에요"를 조합하세요.',
              stem: '밴쿠버는 처음 와봐요.',
              audioText: 'It is my first time in Vancouver.',
              pronunciation: '잇 이즈 마이 퍼스트 타임 인 밴쿠버',
              answer: ['It', 'is', 'my', 'first', 'time', 'in', 'Vancouver.'],
              distractors: ['on', 'one'],
              explanation: '"It’s my first time in + 도시"는 여행 스몰토크의 치트키입니다.'
            },
            {
              id: 'u12-l1-q3',
              type: 'speaking',
              grammarTag: '스피킹 연습',
              prompt: '상대방의 안부 인사에 자연스럽게 받아쳐 보세요.',
              stem: 'Pretty good, thanks! How about you?',
              meaning: '아주 좋아요, 감사합니다! 그쪽은요?',
              audioText: 'Pretty good, thanks! How about you?',
              pronunciation: '프리티 굿, 땡스! 하우 어바웃 유',
              targetPhrase: 'pretty good thanks how about you',
              explanation: '입에 딱 붙여두면 매일 몇 번씩 자연스럽게 쓰게 되는 문장입니다.'
            }
          ]
        },
        {
          id: 'u12-l2',
          title: '예약 변경·취소 및 요청 전화하기',
          subtitle: 'I’d like to book / reschedule / cancel',
          xp: 20,
          vancouverTag: false,
          guide: {
            summary: '전화나 카운터에서 예약을 잡거나(book/reserve), 시간 변경(reschedule), 취소(cancel)할 때 쓰는 실전 패턴입니다. 비즈니스 영어와도 바로 연결됩니다.',
            patterns: [
              { en: 'I’d like to make a reservation for Friday.', pron: '아이드 라이크 투 메이크 어 레저베이션 포 프라이데이', ko: '금요일로 예약하고 싶습니다.', tip: '요일 앞에는 항상 전치사 on! (문맥상 날짜/목적은 for도 자주 씀)' },
              { en: 'Could I reschedule my appointment?', pron: '쿠드 아이 리스케줄 마이 어포인트먼트', ko: '예약 일정을 변경할 수 있을까요?', tip: 'reschedule = 일정을 다시 잡다' }
            ]
          },
          questions: [
            {
              id: 'u12-l2-q1',
              type: 'choice',
              grammarTag: '비즈니스/예약 어휘',
              prompt: '"예약 일정을 변경하다"에 알맞은 동사는?',
              stem: 'I need to ___ my booking to next Monday.',
              audioText: 'I need to reschedule my booking to next Monday.',
              pronunciation: '아이 니드 투 리스케줄 마이 부킹 투 넥스트 먼데이',
              options: ['reschedule', 'refund', 'recommend', 'repeat'],
              answerIndex: 0,
              explanation: 're(다시) + schedule(일정 잡다) = 일정을 변경하다입니다.'
            },
            {
              id: 'u12-l2-q2',
              type: 'type_input',
              grammarTag: '전치사 on/at/in',
              prompt: '특정 요일 앞에 쓰는 전치사를 입력하세요.',
              stem: 'The tour starts ___ Saturday morning.',
              audioText: 'The tour starts on Saturday morning.',
              pronunciation: '더 투어 스타트츠 온 새터데이 모닝',
              acceptedAnswers: ['on'],
              hint: 'o_ (2글자)',
              explanation: '시간은 at, 요일·날짜는 on, 월·연도·계절은 in을 씁니다! (토익 Part 5 필수 암기)'
            },
            {
              id: 'u12-l2-q3',
              type: 'listening',
              grammarTag: '예약 확인 듣기',
              prompt: '전화 응답을 듣고 뜻으로 알맞은 것을 고르세요.',
              stem: '상대방 말 듣기',
              audioText: 'We are fully booked for tonight.',
              pronunciation: '위 아 풀리 북트 포 투나잇',
              options: [
                '오늘 밤은 예약이 꽉 찼습니다.',
                '오늘 밤에 자리가 많이 있습니다.',
                '예약은 내일 확정됩니다.',
                '전화로 예약하실 수 없습니다.'
              ],
              answerIndex: 0,
              explanation: 'fully booked는 "만석이다/예약이 꽉 찼다"라는 뜻입니다.'
            }
          ]
        }
      ]
    }
  ]
};
