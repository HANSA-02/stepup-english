export const STAGE_4 = {
  id: 'stage-4',
  number: 4,
  title: 'Stage 4. 토익 700+ 도약 트랙',
  subtitle: '수동태·완료·관계사 + 비즈니스 어휘 + Part 5/6/7 실전 독해 정복',
  toeicBand: '600 → 750점+ 목표',
  badge: '🏆',
  color: '#FF9600',
  units: [
    {
      id: 'u13',
      title: '토익 핵심 문법 3대장',
      description: '수동태(be+p.p.), 현재완료(have+p.p.), 관계대명사(who/which/that) 한 방에 끝내기',
      icon: '🧩',
      lessons: [
        {
          id: 'u13-l1',
          title: '수동태 (be + p.p.): "~되다 / 되어지다"',
          subtitle: '배송되다, 취소되다, 요구되다 — 토익 1순위 구조',
          xp: 25,
          vancouverTag: false,
          guide: {
            summary: '사물이 주어일 때 "무언가를 한다"가 아니라 "~된다"라는 수동태(be + 과거분사 p.p.)를 씁니다. 뒤에 목적어(명사)가 없으면 수동태일 확률이 90%!',
            patterns: [
              { en: 'The flight was delayed.', pron: '더 플라이트 워즈 딜레이드', ko: '항공편이 지연되었어요.', tip: 'delay(지연시키다) → be delayed(지연되다)' },
              { en: 'Breakfast is included.', pron: '브렉퍼스트 이즈 인클루디드', ko: '조식이 포함되어 있습니다.', tip: 'include(포함하다) → be included(포함되다)' },
              { en: 'The report will be sent tomorrow.', pron: '더 리포트 윌 비 센트 투모로우', ko: '보고서는 내일 발송될 예정입니다.', tip: '조동사 수동태: will be + p.p.' }
            ]
          },
          questions: [
            {
              id: 'u13-l1-q1',
              type: 'choice',
              grammarTag: 'Part 5 수동태',
              prompt: '빈칸에 알맞은 형태를 고르세요.',
              stem: 'All applications must be ___ by Friday.',
              audioText: 'All applications must be submitted by Friday.',
              pronunciation: '올 애플리케이션즈 머스트 비 서브미티드 바이 프라이데이',
              options: ['submitted', 'submit', 'submitting', 'submits'],
              answerIndex: 0,
              explanation: '주어가 All applications(지원서들)이고 뒤에 목적어가 없으며 must be 뒤이므로 과거분사 submitted(제출되어야 한다)가 정답입니다.'
            },
            {
              id: 'u13-l1-q2',
              type: 'choice',
              grammarTag: '실전 수동태',
              prompt: '공항 전광판이나 안내에서 자주 보는 표현의 빈칸을 채우세요.',
              stem: 'The event was ___ due to heavy rain.',
              audioText: 'The event was canceled due to heavy rain.',
              pronunciation: '디 이벤트 워즈 캔슬드 듀 투 헤비 레인',
              options: ['canceled', 'canceling', 'cancel', 'cancels'],
              answerIndex: 0,
              explanation: '행사가 폭우 때문에 "취소되었다"이므로 수동태 was canceled가 맞습니다. (due to = ~때문에)'
            },
            {
              id: 'u13-l1-q3',
              type: 'tile_order',
              grammarTag: '수동태 문장',
              prompt: '"할인이 자동으로 적용됩니다"를 조합하세요.',
              stem: '할인이 자동으로 적용됩니다.',
              audioText: 'A discount is applied automatically.',
              pronunciation: '어 디스카운트 이즈 어플라이드 오토매티컬리',
              answer: ['A', 'discount', 'is', 'applied', 'automatically.'],
              distractors: ['applying', 'apply'],
              explanation: 'be동사 + p.p.(is applied) + 부사(automatically) 순서입니다.'
            }
          ]
        },
        {
          id: 'u13-l2',
          title: '현재완료 (have/has + p.p.) & 관계대명사',
          subtitle: '과거부터 지금까지 이어진 일 / 명사를 길게 꾸며주기',
          xp: 25,
          vancouverTag: false,
          guide: {
            summary: '① have + p.p.: 과거에 시작해 지금까지 이어지거나 이미 끝난 일(already, yet, since, for와 짝꿍!). ② 관계대명사: 사람 뒤엔 who, 사물 뒤엔 which/that으로 뒤에서 설명 붙이기.',
            patterns: [
              { en: 'I have lived here for three years.', pron: '아이 해브 리브드 히어 포 쓰리 이어즈', ko: '여기서 3년째 살고 있어요.', tip: 'for + 기간 / since + 시작 시점은 현재완료와 단짝!' },
              { en: 'The manager who helped me was very kind.', pron: '더 매니저 후 헬프트 미 워즈 베리 카인드', ko: '저를 도와준 매니저는 아주 친절했어요.', tip: 'the manager(사람) + who ~' }
            ]
          },
          questions: [
            {
              id: 'u13-l2-q1',
              type: 'choice',
              grammarTag: 'Part 5 현재완료',
              prompt: '빈칸에 알맞은 시제를 고르세요.',
              stem: 'Ms. Kim ___ in the marketing department since 2022.',
              audioText: 'Ms. Kim has worked in the marketing department since 2022.',
              pronunciation: '미즈 킴 해즈 워크트 인 더 마케팅 디파트먼트 신스 2022',
              options: ['has worked', 'worked', 'is work', 'will worked'],
              answerIndex: 0,
              explanation: '"since + 과거시점(2022)"이 있으면 과거부터 현재까지 계속 일하고 있다는 뜻이므로 현재완료(has worked)가 정답입니다!'
            },
            {
              id: 'u13-l2-q2',
              type: 'choice',
              grammarTag: 'Part 5 관계대명사',
              prompt: '빈칸에 알맞은 관계대명사를 고르세요.',
              stem: 'The technician ___ fixed the printer left a note.',
              audioText: 'The technician who fixed the printer left a note.',
              pronunciation: '더 테크니션 후 픽스트 더 프린터 레프트 어 노트',
              options: ['who', 'which', 'what', 'whom'],
              answerIndex: 0,
              explanation: '앞 명사가 사람(The technician)이고 뒤에 동사(fixed)가 이어지는 주격 관계대명사 자리이므로 who가 정답입니다.'
            },
            {
              id: 'u13-l2-q3',
              type: 'type_input',
              grammarTag: '전치사 since/for',
              prompt: '"3년 동안"처럼 숫자 기간 앞에 쓰는 전치사를 입력하세요.',
              stem: 'We have partnered with them ___ five years.',
              audioText: 'We have partnered with them for five years.',
              pronunciation: '위 해브 파트너드 위드 뎀 포 파이브 이어즈',
              acceptedAnswers: ['for'],
              hint: 'f _ r',
              explanation: '기간의 길이(five years) 앞에는 for, 시작 시점(2021, last month) 앞에는 since를 씁니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u14',
      title: '비즈니스 & 토익 필수 어휘·콜로케이션',
      description: '700점의 핵심은 단어 짝꿍(Collocation)! 회의·일정·승인·마감 어휘',
      icon: '💼',
      lessons: [
        {
          id: 'u14-l1',
          title: '오피스 핵심 동사 & 명사 짝꿍',
          subtitle: 'meet a deadline, make an announcement, provide feedback',
          xp: 25,
          vancouverTag: false,
          guide: {
            summary: '토익 700점 이상은 단어 뜻만 아는 것보다 "어떤 단어와 짝을 이뤄 쓰이는지" 아는 것이 중요합니다.',
            patterns: [
              { en: 'meet the deadline', pron: '밋 더 데드라인', ko: '마감 기한을 맞추다', tip: 'deadline의 짝꿍 동사는 meet!' },
              { en: 'postpone the meeting', pron: '포스트폰 더 미팅', ko: '회의를 연기하다', tip: 'postpone = put off (연기하다)' },
              { en: 'attach the file', pron: '어태치 더 파일', ko: '파일을 첨부하다', tip: '이메일 단골 단어! attached = 첨부된' }
            ]
          },
          questions: [
            {
              id: 'u14-l1-q1',
              type: 'choice',
              grammarTag: '토익 콜로케이션',
              prompt: '"마감 기한을 맞추다"라는 뜻이 되도록 빈칸을 채우세요.',
              stem: 'The team worked overtime to ___ the project deadline.',
              audioText: 'The team worked overtime to meet the project deadline.',
              pronunciation: '더 팀 워크트 오버타임 투 밋 더 프로젝트 데드라인',
              options: ['meet', 'look', 'arrive', 'do'],
              answerIndex: 0,
              explanation: '"기한/요구조건을 충족하다·맞추다"는 항상 동사 meet을 씁니다 (meet the deadline / meet the requirements).'
            },
            {
              id: 'u14-l1-q2',
              type: 'choice',
              grammarTag: '비즈니스 어휘',
              prompt: '빈칸에 문맥상 알맞은 단어를 고르세요.',
              stem: 'Please find the ___ invoice for your recent purchase.',
              audioText: 'Please find the attached invoice for your recent purchase.',
              pronunciation: '플리즈 파인드 디 어태치드 인보이스 포 유어 리센트 퍼체이스',
              options: ['attached', 'delayed', 'crowded', 'expired'],
              answerIndex: 0,
              explanation: 'attached invoice는 "첨부된 청구서(송장)"라는 이메일 관용 표현입니다.'
            },
            {
              id: 'u14-l1-q3',
              type: 'listening',
              grammarTag: 'Part 2 스타일 듣기',
              prompt: '질문을 듣고 가장 적절한 응답을 고르세요.',
              stem: '토익 Part 2 스타일 질문 듣기',
              audioText: 'When is the quarterly budget report due?',
              pronunciation: '웬 이즈 더 쿼털리 버짓 리포트 듀',
              options: [
                'By the end of this month.',
                'It is on the second floor.',
                'Yes, I read the newspaper.',
                'Mr. Park organized the room.'
              ],
              answerIndex: 0,
              explanation: 'When(언제) + due(마감인) 질문이므로 기한을 말하는 "By the end of this month.(이번 달 말까지)"가 정답입니다.'
            },
            {
              id: 'u14-l1-q4',
              type: 'type_input',
              grammarTag: '필수 동사 쓰기',
              prompt: '"파일을 첨부하다"의 동사원형을 입력하세요.',
              stem: 'I forgot to ___ the document to my email.',
              audioText: 'I forgot to attach the document to my email.',
              pronunciation: '아이 포갓 투 어태치 더 다큐먼트 투 마이 이메일',
              acceptedAnswers: ['attach'],
              hint: 'a _ t _ c h',
              explanation: 'attach A to B = B에 A를 첨부하다.'
            }
          ]
        },
        {
          id: 'u14-l2',
          title: 'Part 5 품사 자리 정복 (명사/형용사/부사)',
          subtitle: '해석 안 해도 3초 만에 푸는 문장 구조 공식',
          xp: 25,
          vancouverTag: false,
          guide: {
            summary: '토익 700점 돌파의 1등 공신은 "품사 문제"를 5초 안에 맞히는 것입니다. 어미(-tion 명사, -ive/-able 형용사, -ly 부사)와 앞뒤 단어를 보세요!',
            patterns: [
              { en: '관사(a/the) + [형용사] + [명사]', pron: '예: a reliable supplier', ko: '명사 앞에는 형용사!', tip: '관사 뒤에 명사가 이미 있으면 그 사이는 형용사 자리!' },
              { en: 'be동사 + [부사] + [형용사/p.p.]', pron: '예: was completely renovated', ko: '동사나 형용사를 꾸미는 건 부사(-ly)!', tip: '문장이 이미 완벽할 때 들어가는 자리는 부사!' }
            ]
          },
          questions: [
            {
              id: 'u14-l2-q1',
              type: 'choice',
              grammarTag: 'Part 5 품사',
              prompt: '문장 구조를 보고 빈칸에 알맞은 품사를 고르세요.',
              stem: 'The new software will ___ improve our workflow.',
              audioText: 'The new software will significantly improve our workflow.',
              pronunciation: '더 뉴 소프트웨어 윌 시그니피컨틀리 임프루브 아워 워크플로우',
              options: ['significantly', 'significant', 'significance', 'signify'],
              answerIndex: 0,
              explanation: '조동사 will과 동사원형 improve 사이에는 동사를 수식하는 부사(-ly)인 significantly가 들어갑니다.'
            },
            {
              id: 'u14-l2-q2',
              type: 'choice',
              grammarTag: 'Part 5 명사 자리',
              prompt: '빈칸에 알맞은 단어를 고르세요.',
              stem: 'Customer ___ is our company’s top priority.',
              audioText: 'Customer satisfaction is our company’s top priority.',
              pronunciation: '커스터머 새티스팩션 이즈 아워 컴퍼니즈 탑 프라이어리티',
              options: ['satisfaction', 'satisfy', 'satisfactory', 'satisfied'],
              answerIndex: 0,
              explanation: '주어 자리에서 Customer와 합쳐 "고객 만족(복합명사)"을 만드는 명사 satisfaction이 정답입니다.'
            },
            {
              id: 'u14-l2-q3',
              type: 'choice',
              grammarTag: 'Part 5 형용사 자리',
              prompt: '빈칸에 알맞은 단어를 고르세요.',
              stem: 'We are looking for a ___ candidate with sales experience.',
              audioText: 'We are looking for a qualified candidate with sales experience.',
              pronunciation: '위 아 루킹 포 어 퀄리파이드 캔디데이트 위드 세일즈 익스피리언스',
              options: ['qualified', 'qualify', 'qualification', 'qualifyingly'],
              answerIndex: 0,
              explanation: '관사 a와 명사 candidate(지원자) 사이에는 명사를 수식하는 형용사 qualified(자격을 갖춘)가 들어갑니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u15',
      title: 'TOEIC Part 5/6 실전 집중 모의훈련',
      description: '전치사 vs 접속사, 대명사 격, 어휘 혼동 문제 실전 풀이',
      icon: '📝',
      lessons: [
        {
          id: 'u15-l1',
          title: 'Part 5 핵심 기출 패턴 5선',
          subtitle: '빈출 함정 완벽 방어하기',
          xp: 30,
          vancouverTag: false,
          guide: {
            summary: '700점을 넘으려면 ① 전치사 vs 접속사(during vs while), ② 재귀대명사(yourself/themselves), ③ 수량 표현(many vs much) 문제를 놓치지 않아야 합니다.',
            patterns: [
              { en: 'during + 명사 / while + 주어+동사', pron: '예: during the conference', ko: '~하는 동안', tip: 'during은 전치사, while은 접속사!' },
              { en: 'regardless of + 명사', pron: '리가들리스 오브', ko: '~에 상관없이', tip: '전치사구! of 뒤에 명사가 와요.' }
            ]
          },
          questions: [
            {
              id: 'u15-l1-q1',
              type: 'choice',
              grammarTag: 'Part 5 전치사/접속사',
              prompt: '빈칸에 알맞은 것을 고르세요.',
              stem: 'No photography is allowed ___ the presentation.',
              audioText: 'No photography is allowed during the presentation.',
              pronunciation: '노 포토그래피 이즈 얼라우드 듀어링 더 프레젠테이션',
              options: ['during', 'while', 'when', 'although'],
              answerIndex: 0,
              explanation: '뒤에 동사 없이 명사구(the presentation)만 왔으므로 전치사 during이 정답입니다.'
            },
            {
              id: 'u15-l1-q2',
              type: 'choice',
              grammarTag: 'Part 5 대명사',
              prompt: '빈칸에 알맞은 대명사를 고르세요.',
              stem: 'Employees should submit ___ expense reports by Monday.',
              audioText: 'Employees should submit their expense reports by Monday.',
              pronunciation: '임플로이즈 슈드 서브밋 데어 익스펜스 리포츠 바이 먼데이',
              options: ['their', 'they', 'them', 'theirs'],
              answerIndex: 0,
              explanation: '명사구(expense reports) 앞에는 소유격(their = 그들의)이 와야 합니다.'
            },
            {
              id: 'u15-l1-q3',
              type: 'choice',
              grammarTag: 'Part 5 상관접속사',
              prompt: '짝꿍 표현을 찾아 빈칸을 채우세요.',
              stem: 'Both the marketing team ___ the design team attended the workshop.',
              audioText: 'Both the marketing team and the design team attended the workshop.',
              pronunciation: '보스 더 마케팅 팀 앤 더 디자인 팀 어텐디드 더 워크샵',
              options: ['and', 'or', 'nor', 'but'],
              answerIndex: 0,
              explanation: 'Both A and B (A와 B 둘 다), Either A or B, Neither A nor B — 짝꿍 암기 필수!'
            },
            {
              id: 'u15-l1-q4',
              type: 'choice',
              grammarTag: 'Part 5 어휘',
              prompt: '문맥상 가장 알맞은 부사를 고르세요.',
              stem: 'Tickets for the concert are ___ available online only.',
              audioText: 'Tickets for the concert are currently available online only.',
              pronunciation: '티켓츠 포 더 콘서트 아 커런틀리 어베일러블 온라인 온리',
              options: ['currently', 'previously', 'rarely', 'hardly'],
              answerIndex: 0,
              explanation: 'currently는 "현재(지금)"라는 뜻의 토익 최빈출 부사입니다.'
            }
          ]
        }
      ]
    },
    {
      id: 'u16',
      title: 'TOEIC Part 7 비즈니스 이메일 & 공지 독해',
      description: '실제 토익 지문(이메일·사내 공지)을 읽고 핵심 정보 빠르게 찾아내기',
      icon: '📄',
      lessons: [
        {
          id: 'u16-l1',
          title: 'Part 7 실전: 사내 공지 & 예약 변경 이메일',
          subtitle: '목적 파악하기 + 세부 정보 스캐닝 훈련',
          xp: 35,
          vancouverTag: false,
          guide: {
            summary: 'Part 7 지문은 전부 꼼꼼히 번역하려 하기보다 ① 제목(Subject)과 첫 문장에서 목적을 파악하고, ② 질문의 키워드(날짜·시간·조건)를 지문에서 찾아 매칭하는 훈련이 핵심입니다.',
            patterns: [
              { en: 'I am writing to inform you that...', pron: '아이 엠 라이팅 투 인폼 유 댓', ko: '~을 알려드리기 위해 연락드렸습니다.', tip: '이메일의 목적을 알려주는 가장 흔한 첫 문장!' },
              { en: 'Please note that...', pron: '플리즈 노트 댓', ko: '~라는 점을 유의해 주세요.', tip: '주의사항·예외 조건이 나오는 단골 표현!' }
            ]
          },
          questions: [
            {
              id: 'u16-l1-q1',
              type: 'choice',
              grammarTag: 'Part 7 목적 추론',
              prompt: '다음 공지문을 읽고 글의 목적을 고르세요.',
              passage:
                'NOTICE: Waterfront Building Elevator Maintenance\n' +
                'Please be advised that the main elevators in the Waterfront Building will undergo scheduled maintenance this Saturday, January 16, from 8:00 A.M. to 1:00 P.M. During this time, employees and visitors are asked to use the service elevator located near the east entrance. Normal operation will resume at 1:00 P.M. We apologize for any inconvenience.',
              stem: '이 공지문의 주된 목적은 무엇인가요?',
              audioText: 'Please be advised that the main elevators will undergo scheduled maintenance this Saturday.',
              pronunciation: '리딩 지문의 핵심 문장을 들어보세요',
              options: [
                '승강기 정기 점검에 대해 안내하려고',
                '신규 건물 오픈 일정을 홍보하려고',
                '주차장 요금 인상을 공지하려고',
                '주말 근무 수당 신청을 받으려고'
              ],
              answerIndex: 0,
              explanation: 'undergo scheduled maintenance(정기 점검을 받다)가 핵심 키워드입니다.'
            },
            {
              id: 'u16-l1-q2',
              type: 'choice',
              grammarTag: 'Part 7 세부 정보',
              prompt: '위 공지문의 내용과 일치하는 것은?',
              passage:
                'NOTICE: Waterfront Building Elevator Maintenance\n' +
                'Please be advised that the main elevators in the Waterfront Building will undergo scheduled maintenance this Saturday, January 16, from 8:00 A.M. to 1:00 P.M. During this time, employees and visitors are asked to use the service elevator located near the east entrance. Normal operation will resume at 1:00 P.M. We apologize for any inconvenience.',
              stem: '점검 시간 동안 방문객은 어떻게 해야 하나요?',
              audioText: 'Visitors are asked to use the service elevator located near the east entrance.',
              pronunciation: '비지터즈 아 애스크드 투 유즈 더 서비스 엘리베이터',
              options: [
                '동쪽 입구 근처의 화물용/서비스 승강기를 이용한다.',
                '오후 1시까지 건물에 출입할 수 없다.',
                '정문 계단만 이용해야 한다.',
                '일요일 오전까지 점검이 계속된다.'
              ],
              answerIndex: 0,
              explanation: '"use the service elevator located near the east entrance"와 정확히 일치합니다.'
            },
            {
              id: 'u16-l1-q3',
              type: 'choice',
              grammarTag: 'Part 7 이메일 독해',
              prompt: '다음 이메일을 읽고 질문에 답하세요.',
              passage:
                'Subject: Updated Shipping Schedule — Order #4821\n' +
                'Dear Mr. Choi,\n' +
                'Thank you for your recent order with Pacific Office Supplies. Unfortunately, the ergonomic chairs you requested are currently out of stock at our Vancouver warehouse. A new shipment is expected to arrive on Tuesday, and your order will be shipped immediately on Wednesday morning at no additional shipping charge. If you prefer to cancel or modify your order, please reply to this e-mail before 5:00 P.M. on Monday.',
              stem: '이메일에 따르면 Mr. Choi가 주문을 취소하려면 언제까지 답장해야 하나요?',
              audioText: 'If you prefer to cancel your order, please reply to this email before 5 P.M. on Monday.',
              pronunciation: '이프 유 프리퍼 투 캔슬 유어 오더, 플리즈 리플라이 비포 파이브 피엠 온 먼데이',
              options: [
                '월요일 오후 5시 이전',
                '화요일 오전',
                '수요일 아침',
                '금요일 오후 5시 이전'
              ],
              answerIndex: 0,
              explanation: '마지막 문장 "before 5:00 P.M. on Monday"가 정답의 근거입니다.'
            },
            {
              id: 'u16-l1-q4',
              type: 'choice',
              grammarTag: 'Part 7 추론',
              prompt: '위 이메일의 내용 중 사실이 아닌 것은?',
              passage:
                'Subject: Updated Shipping Schedule — Order #4821\n' +
                'Dear Mr. Choi,\n' +
                'Thank you for your recent order with Pacific Office Supplies. Unfortunately, the ergonomic chairs you requested are currently out of stock at our Vancouver warehouse. A new shipment is expected to arrive on Tuesday, and your order will be shipped immediately on Wednesday morning at no additional shipping charge. If you prefer to cancel or modify your order, please reply to this e-mail before 5:00 P.M. on Monday.',
              stem: '배송 지연에 따른 회사의 조치로 맞는 것은?',
              audioText: 'Your order will be shipped immediately on Wednesday morning at no additional shipping charge.',
              pronunciation: '앳 노우 어디셔널 쉬핑 차지',
              options: [
                '추가 배송비 없이 수요일 아침에 발송해 준다.',
                '다른 브랜드 의자로 자동 교체 발송한다.',
                '주문을 무조건 전액 환불 처리했다.',
                '화요일 아침에 이미 배송이 완료되었다.'
              ],
              answerIndex: 0,
              explanation: '"at no additional shipping charge(추가 배송비 없이)"가 핵심 포인트입니다. (no additional charge = 무료로!)'
            }
          ]
        }
      ]
    }
  ]
};
