export interface StatEffects {
  majorAptitude?: number;
  extracurricular?: number;
  networking?: number;
  mental?: number;
  dreamGauge?: number;
}

export interface Choice {
  id: string;
  name: string;
  type: string;
  effects: StatEffects;
  description: string;
}

export interface Quest {
  id: string;
  name: string;
  grade: number;
  conditions: {
    majorAptitude?: number;
    extracurricular?: number;
    networking?: number;
  };
  rewards: StatEffects;
  description: string;
}

export interface Major {
  id: string;
  name: string;
  department: string;
  welcomeMessage: string;
  avatarPlaceholder: string;
  avatarStyle: {
    color: string;
    accessory: string;
    description: string;
  };
  choices: {
    [grade: number]: Choice[];
  };
  quests: Quest[];
  jobSearchingChoices: Choice[];
}

export const majorDataList: Major[] = [
  // 1. 법학부 (공공인재전공) - NEW!
  {
    id: "law-admin",
    name: "법학부 (공공인재전공)",
    department: "법경영대학",
    welcomeMessage: "지식재산권, 기술법, 공공행정 및 변리사·포렌식 커리어의 세계에 오신 것을 환영합니다! 사회의 정의와 기술의 가치를 수호하세요.",
    avatarPlaceholder: "⚖️",
    avatarStyle: {
      color: "from-blue-600 to-indigo-800",
      accessory: "keyboard",
      description: "법전과 특허 판례집을 품에 안은 명석한 법률 전문가"
    },
    choices: {
      1: [
        {
          id: "la_1_1",
          name: "[민법총칙 & 헌법학 개론] 수강",
          type: "전공 기초",
          effects: { majorAptitude: 15, mental: -5 },
          description: "권리와 의무의 기본 원리를 다루며 판례 요약 보고서를 작성합니다."
        },
        {
          id: "la_1_2",
          name: "[지식재산권법 입문] 특허 기초 학술 세미나",
          type: "전공/특허",
          effects: { majorAptitude: 10, dreamGauge: 5 },
          description: "신기술 특허 및 상표권 관련 주요 법원 판례를 스터디합니다."
        },
        {
          id: "la_1_3",
          name: "[로스쿨 & 변리사 시험 준비 동아리] 가입",
          type: "비교과/학술",
          effects: { extracurricular: 10, networking: 15 },
          description: "동아리 부원들과 스터디 일정을 짜고 고시실을 탐방합니다."
        },
        {
          id: "la_1_4",
          name: "[공공 정책 및 포렌식 보안 서포터즈]",
          type: "비교과/활동",
          effects: { extracurricular: 15, networking: 10 },
          description: "디지털 증거 수집 및 정보보호 법률 서포터즈로 활동합니다."
        },
        {
          id: "la_1_5",
          name: "[법학관 도서관 스터디룸 & 잔디밭 휴식]",
          type: "휴식/교양",
          effects: { mental: 20 },
          description: "도서관 공강 시간에 아메리카노를 마시며 여유를 즐깁니다."
        }
      ],
      2: [
        {
          id: "la_2_1",
          name: "[특허법 & 상표법] 변리사 1차 대비 밤샘 스터디",
          type: "전공 심화",
          effects: { majorAptitude: 15, mental: -10 },
          description: "특허출원 절차와 심사 청구 조항을 지독하게 암기합니다."
        },
        {
          id: "la_2_2",
          name: "[디지털 포렌식과 증거법] 실습",
          type: "전공/실무",
          effects: { majorAptitude: 10, extracurricular: 10 },
          description: "사이버 범죄 수사 시 디지털 증거 획득 절차 법리를 실습합니다."
        },
        {
          id: "la_2_3",
          name: "[전국 대학생 모의재판 경진대회] 참가",
          type: "비교과/공모전",
          effects: { extracurricular: 15, networking: 10, dreamGauge: 5 },
          description: "원고 측 변호인 역할을 맡아 서면을 작성하고 모의 법정 논쟁을 펼칩니다."
        },
        {
          id: "la_2_4",
          name: "[법률 소외계층 무료 상담] 봉사단",
          type: "비교과/봉사",
          effects: { extracurricular: 15, dreamGauge: 5 },
          description: "교수님 지도하에 지역 주민들의 간단한 법률 상식 상담을 돕습니다."
        },
        {
          id: "la_2_5",
          name: "[사동 카페거리 스터디 & 영화 관람]",
          type: "휴식/교양",
          effects: { mental: 15 },
          description: "법률 스릴러 영화를 관람하며 스트레스를 날려 보냅니다."
        }
      ],
      3: [
        {
          id: "la_3_1",
          name: "[행정법 & 국가공무원 PSAT] 모의고사",
          type: "전공 핵심",
          effects: { majorAptitude: 15, mental: -10 },
          description: "행정 처분 취소 소송과 공공 인프라 행정 법리를 공부합니다."
        },
        {
          id: "la_3_2",
          name: "[기술특허 실무 IC-PBL] 기업 특허 분석",
          type: "산학 연계",
          effects: { majorAptitude: 10, extracurricular: 15, dreamGauge: 5 },
          description: "IT 기업의 양자/반도체 특허 회피 전략 서면을 완성합니다."
        },
        {
          id: "la_3_3",
          name: "[특허법인 / 변리사 랩실 현장 인턴십]",
          type: "산학 연계",
          effects: { extracurricular: 20, dreamGauge: 10 },
          description: "대형 특허법인에서 명세서 작성 보조 및 특허 분석 일을 배웁니다."
        },
        {
          id: "la_3_4",
          name: "[법학부 고시반 지식재산 스터디장]",
          type: "비교과/리더십",
          effects: { networking: 15, majorAptitude: 5 },
          description: "고시반 스터디 팀장으로서 스터디원들의 판례 퀴즈를 직접 냅니다."
        },
        {
          id: "la_3_5",
          name: "[주말 호수공원 러닝 & 템플스테이]",
          type: "휴식/교양",
          effects: { mental: 25 },
          description: "맑은 공기를 마시며 뛰고 조용한 절에서 마음을 다잡습니다."
        }
      ],
      4: [
        {
          id: "la_4_1",
          name: "[변리사 2차 실무 논술 & 로스쿨 LEET 시험]",
          type: "전공 심화",
          effects: { majorAptitude: 15, dreamGauge: 15, mental: -10 },
          description: "특허 민사소송법 사례형 논술을 작성하고 고득점을 받습니다."
        },
        {
          id: "la_4_2",
          name: "[법학 종합 캡스톤] 기술법률 가이드북 제작",
          type: "졸업 과제",
          effects: { majorAptitude: 15, extracurricular: 10 },
          description: "AI 및 첨단 기술 스타트업을 위한 특허 가이드북을 출판합니다."
        },
        {
          id: "la_4_3",
          name: "[디지털 포렌식 국립 수사 연구소 인턴]",
          type: "현장 경험",
          effects: { extracurricular: 20, dreamGauge: 10 },
          description: "국가 디지털 포렌식 센터에서 실전 수사 장비 조작법을 익힙니다."
        },
        {
          id: "la_4_4",
          name: "[졸업 학술제 기획 및 발표]",
          type: "졸업 행사",
          effects: { networking: 15, dreamGauge: 10 },
          description: "학부 졸업 발표회에서 지식재산권의 미래를 주제로 발표합니다."
        },
        {
          id: "la_4_5",
          name: "[동기들과 제주도 졸업 우정 여행]",
          type: "휴식/여행",
          effects: { mental: 30 },
          description: "제주도 푸른 바다를 바라보며 지난 고시 준비와 대학 생활을 추억합니다."
        }
      ]
    },
    quests: [
      {
        id: "quest_la_2",
        name: "전국 대학생 모의재판 경진대회 최우수상 수상",
        grade: 2,
        conditions: { majorAptitude: 35, extracurricular: 25 },
        rewards: { extracurricular: 20, dreamGauge: 15 },
        description: "뛰어난 법리 변론으로 모의재판에서 최우수상을 차치하고 학부의 자랑이 됩니다."
      },
      {
        id: "quest_la_3",
        name: "변리사 1차 시험 합격 쾌거",
        grade: 3,
        conditions: { majorAptitude: 60 },
        rewards: { majorAptitude: 25, dreamGauge: 20 },
        description: "엄청난 노력 끝에 변리사 1차 시험에 당당히 합격하며 고시반 플래카드가 걸립니다."
      },
      {
        id: "quest_la_4",
        name: "대형 로스쿨 최종 합격 & 변리사 수석 등극",
        grade: 4,
        conditions: { majorAptitude: 70, extracurricular: 50 },
        rewards: { dreamGauge: 25 },
        description: "명문 로스쿨 진학과 변리사 최종 합격의 영예를 동시에 거머쥐게 됩니다."
      }
    ],
    jobSearchingChoices: [
      {
        id: "js_la_1",
        name: "[특허법인 변리사 수습 면접 준비]",
        type: "취업 준비",
        effects: { majorAptitude: 15, dreamGauge: 15 },
        description: "기술 특허 명세서 검토 면접을 철저하게 대비합니다."
      },
      {
        id: "js_la_2",
        name: "[디지털 포렌식 수사관 공채 서류 접수]",
        type: "실전 지원",
        effects: { extracurricular: 15, dreamGauge: 15 },
        description: "경찰청 및 국립포렌식 수사관 채용 시험 서류를 제출합니다."
      },
      {
        id: "js_la_3",
        name: "[로스쿨 LEET 자소서 완성]",
        type: "고시 진로",
        effects: { majorAptitude: 10, dreamGauge: 10 },
        description: "법조인이 되기 위해 정성스럽게 로스쿨 지원서를 작성합니다."
      },
      {
        id: "js_la_4",
        name: "[국가 행정 연구원 공채 준비]",
        type: "공공 커리어",
        effects: { networking: 15, dreamGauge: 10 },
        description: "정부출연 행정 정책 연구원 면접 전형을 치릅니다."
      }
    ]
  },

  // 2. 수리물리학과 (기초자연과학부) - NEW!
  {
    id: "math-physics",
    name: "수리물리학과 (기초자연과학부)",
    department: "자연과학대학",
    welcomeMessage: "우주의 수리 법칙과 양자 물리 현상을 연구하는 기초자연과학의 정수! 자연계의 비밀을 수식과 데이터로 해석하세요.",
    avatarPlaceholder: "📐",
    avatarStyle: {
      color: "from-teal-600 to-emerald-800",
      accessory: "quantum",
      description: "칠판에 칠판가루를 묻혀가며 우주 방정식을 계산하는 순수 과학자"
    },
    choices: {
      1: [
        {
          id: "mp_1_1",
          name: "[선형대수학 & 미적분학 I] 수강",
          type: "전공 기초",
          effects: { majorAptitude: 15, mental: -5 },
          description: "행정 공간과 미분방정식 기본 정리들을 증명하고 과제를 풀어냅니다."
        },
        {
          id: "mp_1_2",
          name: "[일반물리학 & 실험] 고전역학 실습",
          type: "전공 기초",
          effects: { majorAptitude: 10, dreamGauge: 5 },
          description: "진추와 낙하 실험 장비로 뉴턴 운동 법칙 수치를 검증합니다."
        },
        {
          id: "mp_1_3",
          name: "[자연과학 탐구 소모임] 과학 도서 스터디",
          type: "비교과/학술",
          effects: { extracurricular: 10, networking: 15 },
          description: "파인만의 물리 스터디 책을 함께 읽으며 기초 소양을 넓힙니다."
        },
        {
          id: "mp_1_4",
          name: "[파이썬 수치해석 코딩 캠프]",
          type: "비교과/활동",
          effects: { majorAptitude: 10, extracurricular: 5 },
          description: "NumPy와 SciPy를 이용해 물리 수식 파동 그래프를 그려봅니다."
        },
        {
          id: "mp_1_5",
          name: "[자연대 휴게관 산책 & 맛있는 학식]",
          type: "휴식/교양",
          effects: { mental: 20 },
          description: "따스한 햇볕 아래 머리를 식히며 학식을 먹습니다."
        }
      ],
      2: [
        {
          id: "mp_2_1",
          name: "[양자역학 I & 복소수치해석] 밤샘 난제 계산",
          type: "전공 심화",
          effects: { majorAptitude: 15, mental: -10 },
          description: "파동함수의 붕괴 수식을 수집하며 미시 세계를 파헤칩니다."
        },
        {
          id: "mp_2_2",
          name: "[통계물리학 & 확률론] 데이터 분석",
          type: "전공 심화",
          effects: { majorAptitude: 10, dreamGauge: 5 },
          description: "열역학 통계 수치와 엔트로피 변화량을 직접 시뮬레이션합니다."
        },
        {
          id: "mp_2_3",
          name: "[전국 대학생 수학/물리 경시대회] 출전",
          type: "비교과/공모전",
          effects: { extracurricular: 15, dreamGauge: 10 },
          description: "전국의 자연대 학생들과 겨루어 수리 해법 상을 수상합니다."
        },
        {
          id: "mp_2_4",
          name: "[청소년 과학 멘토링 봉사단]",
          type: "비교과/봉사",
          effects: { extracurricular: 15, networking: 10 },
          description: "중고등학생들에게 재미있는 물리 실험과 수학 공부법을 가르칩니다."
        },
        {
          id: "mp_2_5",
          name: "[호수 주변 전동킥보드 산책 & 휴식]",
          type: "휴식/교양",
          effects: { mental: 15 },
          description: "바람을 쐬며 지친 두뇌 회로를 편안하게 해줍니다."
        }
      ],
      3: [
        {
          id: "mp_3_1",
          name: "[상대성이론 & 입자물리학] 세미나",
          type: "전공 핵심",
          effects: { majorAptitude: 15, dreamGauge: 10 },
          description: "아인슈타인 장방정식과 암어 입자물리 이론을 체득합니다."
        },
        {
          id: "mp_3_2",
          name: "[한국연구재단 학술지] 논문 작성 제출",
          type: "연구/실습",
          effects: { majorAptitude: 15, extracurricular: 10, mental: -5 },
          description: "수리 데이터 분석 논문을 작성하여 자연과학 학술지에 제출합니다."
        },
        {
          id: "mp_3_3",
          name: "[국립 기초과학 연구원 (IBS) 인턴십]",
          type: "산학 연계",
          effects: { extracurricular: 20, dreamGauge: 10 },
          description: "첨단 초고속 파동 입자 연구소에서 연구원 인턴을 수행합니다."
        },
        {
          id: "mp_3_4",
          name: "[자연대 학술제 대표 포스터 발표]",
          type: "비교과/행사",
          effects: { networking: 15, extracurricular: 5 },
          description: "동문들과 교수님들 앞에서 수리물리 시뮬레이션 결과를 선보입니다."
        },
        {
          id: "mp_3_5",
          name: "[주말 캠핑 & 밤하늘 천문 관측]",
          type: "휴식/여행",
          effects: { mental: 25 },
          description: "망원경으로 별자리를 관측하며 힐링의 시간을 갖습니다."
        }
      ],
      4: [
        {
          id: "mp_4_1",
          name: "[계산물리학 캡스톤] 퀀텀 알고리즘 구현",
          type: "졸업 과제",
          effects: { majorAptitude: 15, dreamGauge: 15 },
          description: "양자 머신러닝 계산 알고리즘 프로그램을 완벽히 작성합니다."
        },
        {
          id: "mp_4_2",
          name: "[자연과학 졸업 학술 논문 심사 통과]",
          type: "졸업 평가",
          effects: { majorAptitude: 15, extracurricular: 10 },
          description: "심사위원 교수님 만장일치로 졸업 논문 우수상을 받습니다."
        },
        {
          id: "mp_4_3",
          name: "[글로벌 수리물리 학회 포스터 발표]",
          type: "국제 발표",
          effects: { extracurricular: 20, dreamGauge: 10 },
          description: "국제 자연과학 컨퍼런스에서 연구 결과를 영문 스피치합니다."
        },
        {
          id: "mp_4_4",
          name: "[동기들과 랩실 송별회 파티]",
          type: "학부 행사",
          effects: { networking: 15, mental: 10 },
          description: "4년간 함께 연구한 학우들과 마지막 밤샘 축배를 듭니다."
        },
        {
          id: "mp_4_5",
          name: "[대부도 낙조 해변 우정 여행]",
          type: "휴식/여행",
          effects: { mental: 30 },
          description: "해변의 노을을 바라보며 자연과학자로서의 앞날을 다짐합니다."
        }
      ]
    },
    quests: [
      {
        id: "quest_mp_2",
        name: "전국 수리물리 학술 경시대회 입상",
        grade: 2,
        conditions: { majorAptitude: 35, extracurricular: 25 },
        rewards: { extracurricular: 20, dreamGauge: 15 },
        description: "명쾌한 풀이법으로 경시대회 우수상을 받아 자연대의 기상을 높입니다."
      },
      {
        id: "quest_mp_3",
        name: "한국연구재단 SCI급 학술지 논문 게재",
        grade: 3,
        conditions: { majorAptitude: 60 },
        rewards: { majorAptitude: 25, dreamGauge: 20 },
        description: "학부생 연구로 작성한 수리 물리 논문이 SCI급 학술지에 전격 게재됩니다."
      },
      {
        id: "quest_mp_4",
        name: "국립 자연과학 연구원 수석 합격",
        grade: 4,
        conditions: { majorAptitude: 70, extracurricular: 50 },
        rewards: { dreamGauge: 25 },
        description: "국책 연구소 수석 연구원으로 입사하여 연구자의 꿈을 실현합니다."
      }
    ],
    jobSearchingChoices: [
      {
        id: "js_mp_1",
        name: "[국립 자연과학 연구소 채용 시험 준비]",
        type: "연구 진로",
        effects: { majorAptitude: 15, dreamGauge: 15 },
        description: "물리/수학/통계 연구원 실기 필기 시험을 대비합니다."
      },
      {
        id: "js_mp_2",
        name: "[자연계 대학원 석박사 통합과정 준비]",
        type: "학술 진로",
        effects: { majorAptitude: 15, dreamGauge: 10 },
        description: "지도교수님 연구실로 진학하여 수리물리 연구를 지속합니다."
      },
      {
        id: "js_mp_3",
        name: "[금융/데이터 수리통계 분석가 인턴 지원]",
        type: "기업 진로",
        effects: { extracurricular: 15, dreamGauge: 10 },
        description: "금융권 및 퀀트 데이터 분석가 직군 서류를 제출합니다."
      },
      {
        id: "js_mp_4",
        name: "[연구원 취업 면접 포트폴리오 스터디]",
        type: "취업 준비",
        effects: { networking: 15, dreamGauge: 10 },
        description: "연구 논문 포스터와 스피치 면접을 철저히 다듬습니다."
      }
    ]
  },

  // 3. 교육공학과 (사범/교육대학) - NEW!
  {
    id: "edu-tech",
    name: "교육공학과 (사범/교육대학)",
    department: "사범교육대학",
    welcomeMessage: "AI 에듀테크, 교수 설계 및 차세대 미래 교육 시스템을 혁신할 리더가 되세요! 인재 양성과 학술 연구의 주역.",
    avatarPlaceholder: "🎓",
    avatarStyle: {
      color: "from-purple-600 to-pink-700",
      accessory: "keyboard",
      description: "스마트 태블릿과 AI 교육 앱을 활용해 차세대 수업을 시연하는 교수자"
    },
    choices: {
      1: [
        {
          id: "et_1_1",
          name: "[교육학 개론 & 학습 심리학] 수강",
          type: "전공 기초",
          effects: { majorAptitude: 15, mental: -5 },
          description: "인간의 학습 동기와 교수법 이론의 기초를 닦습니다."
        },
        {
          id: "et_1_2",
          name: "[교육 공학 및 멀티미디어] 개발 실습",
          type: "전공 기초",
          effects: { majorAptitude: 10, extracurricular: 5 },
          description: "인터랙티브 학습 콘텐츠 제작 도구를 익힙니다."
        },
        {
          id: "et_1_3",
          name: "[사범대 풍물 & 봉사 동아리] 활동",
          type: "비교과/행사",
          effects: { extracurricular: 10, networking: 15 },
          description: "동아리 선후배들과 어울려 따뜻한 공동체 의식을 만듭니다."
        },
        {
          id: "et_1_4",
          name: "[청소년 학습 지도 교육 멘토링]",
          type: "비교과/봉사",
          effects: { extracurricular: 15, dreamGauge: 5 },
          description: "지역 소외계층 청소년들에게 꿈을 주는 공부 멘토링을 진행합니다."
        },
        {
          id: "et_1_5",
          name: "[사범관 옥상 카페 스터디 & 힐링]",
          type: "휴식/교양",
          effects: { mental: 20 },
          description: "햇살 가득한 카페에서 커피를 마시며 여유를 찾습니다."
        }
      ],
      2: [
        {
          id: "et_2_1",
          name: "[AI 에듀테크 알고리즘 설계] 과제",
          type: "전공 심화",
          effects: { majorAptitude: 15, mental: -10 },
          description: "학생 맞춤형 수준별 AI 챗봇 교육 모델 파이프라인을 구상합니다."
        },
        {
          id: "et_2_2",
          name: "[교수 설계 모델 및 수업 매체 분석]",
          type: "전공 심화",
          effects: { majorAptitude: 10, dreamGauge: 5 },
          description: "ADDIE 교수 설계 모델에 기반하여 효율적인 교육안을 집필합니다."
        },
        {
          id: "et_2_3",
          name: "[대한민국 에듀테크 소프트웨어 공모전] 참전",
          type: "비교과/공모전",
          effects: { extracurricular: 15, dreamGauge: 10 },
          description: "몰입형 메타버스 학습 교안을 빌드하여 대회에 출품합니다."
        },
        {
          id: "et_2_4",
          name: "[교직 이수 선발 심사 준비]",
          type: "전공 역량",
          effects: { majorAptitude: 10, networking: 10 },
          description: "교직 이수자 선발 면접과 심리학 포트폴리오를 준비합니다."
        },
        {
          id: "et_2_5",
          name: "[영화 관람 & 사동 맛집 투어]",
          type: "휴식/교양",
          effects: { mental: 15 },
          description: "힐링 영화를 보고 동기들과 수다를 떨며 스트레스를 해소합니다."
        }
      ],
      3: [
        {
          id: "et_3_1",
          name: "[스마트 교육 환경 구축 IC-PBL] 프로젝트",
          type: "산학 연계",
          effects: { majorAptitude: 15, extracurricular: 10 },
          description: "실제 학교 교실에 도입될 AI 학습 디바이스 가이드를 완성합니다."
        },
        {
          id: "et_3_2",
          name: "[중고등학교 실전 교생 실습] 대활약",
          type: "현장 경험",
          effects: { extracurricular: 20, networking: 15, dreamGauge: 10 },
          description: "직접 교단에 서서 학생들과 만남을 가지고 명수업을 진행합니다."
        },
        {
          id: "et_3_3",
          name: "[에듀테크 스타트업 산학 인턴십]",
          type: "산학 연계",
          effects: { extracurricular: 15, dreamGauge: 10 },
          description: "성장하는 교육 코딩 스타트업에서 교육 기획 인턴으로 활약합니다."
        },
        {
          id: "et_3_4",
          name: "[교육학 연구회 세미나 스피치]",
          type: "비교과/학술",
          effects: { networking: 15, majorAptitude: 5 },
          description: "교육학회 워크숍에서 AI 융합 교육의 미래를 스피치합니다."
        },
        {
          id: "et_3_5",
          name: "[호수공원 피크닉 & 템플스테이]",
          type: "휴식/여행",
          effects: { mental: 25 },
          description: "자연 속에서 지친 마음을 다스리고 평온을 되찾습니다."
        }
      ],
      4: [
        {
          id: "et_4_1",
          name: "[교육공학 캡스톤] AI 학습 솔루션 제작",
          type: "졸업 과제",
          effects: { majorAptitude: 15, dreamGauge: 15 },
          description: "AI 학습 분석 알고리즘이 내장된 에듀 플랫폼 졸업작품을 제출합니다."
        },
        {
          id: "et_4_2",
          name: "[교육학 논문 작성 & 학술지 게재]",
          type: "연구 실적",
          effects: { majorAptitude: 15, extracurricular: 10 },
          description: "디지털 교육 효과성에 관한 논문을 정식 학술지에 올립니다."
        },
        {
          id: "et_4_3",
          name: "[교육부 / 국립 교육 연구원 인턴]",
          type: "현장 경험",
          effects: { extracurricular: 20, dreamGauge: 10 },
          description: "국가 교육 정책 연구 부서에서 정책 인턴으로 활약합니다."
        },
        {
          id: "et_4_4",
          name: "[사범대 졸업 발표회 종합 전시]",
          type: "졸업 행사",
          effects: { networking: 15, dreamGauge: 10 },
          description: "후배들과 교수님들 앞에서 4년간의 교육성과를 전시합니다."
        },
        {
          id: "et_4_5",
          name: "[동기들과 제주도 졸업 우정 여행]",
          type: "휴식/여행",
          effects: { mental: 30 },
          description: "제주 바다를 보며 훌륭한 교육자가 되겠다는 다짐을 합니다."
        }
      ]
    },
    quests: [
      {
        id: "quest_et_2",
        name: "대한민국 에듀테크 공모전 최우수상 수상",
        grade: 2,
        conditions: { majorAptitude: 35, extracurricular: 25 },
        rewards: { extracurricular: 20, dreamGauge: 15 },
        description: "창의적인 교육 소프트웨어로 공모전 최우수상을 차지합니다."
      },
      {
        id: "quest_et_3",
        name: "실전 교생 실습 대표 대표 우수 교사 표창",
        grade: 3,
        conditions: { majorAptitude: 60 },
        rewards: { majorAptitude: 25, dreamGauge: 20 },
        description: "학생들의 압도적인 인기를 받으며 실습학교 최고 실습생 표창을 받습니다."
      },
      {
        id: "quest_et_4",
        name: "AI 에듀테크 스타트업 창업 & 교수임용 트랙 진입",
        grade: 4,
        conditions: { majorAptitude: 70, extracurricular: 50 },
        rewards: { dreamGauge: 25 },
        description: "혁신 교육 스타트업 창업과 동시에 대학원 학술 연구원 석박사 과정을 확정합니다."
      }
    ],
    jobSearchingChoices: [
      {
        id: "js_et_1",
        name: "[대학교수 및 에듀테크 연구원 대학원 준비]",
        type: "연구 진로",
        effects: { majorAptitude: 15, dreamGauge: 15 },
        description: "교육학 및 인공지능 교육 연구실 석박사 과정을 대비합니다."
      },
      {
        id: "js_et_2",
        name: "[에듀테크 메이저 기업 교육기획자 채용 서류]",
        type: "기업 진로",
        effects: { extracurricular: 15, dreamGauge: 15 },
        description: "유명 에듀테크 테크기업 서비스 PM 및 기획자로 서류를 냅니다."
      },
      {
        id: "js_et_3",
        name: "[임용고시 / 전문 교사 시험 대비]",
        type: "교직 진로",
        effects: { majorAptitude: 10, dreamGauge: 10 },
        description: "임용고시 스터디를 수행하고 2차 시연을 연습합니다."
      },
      {
        id: "js_et_4",
        name: "[국책 교육 연구원 취업 면접 스터디]",
        type: "공공 커리어",
        effects: { networking: 15, dreamGauge: 10 },
        description: "교육부 산하 연구소 및 교육 정책 연구원 면접을 대비합니다."
      }
    ]
  },

  // 4. 지능정보양자공학전공
  {
    id: "quantum-eng",
    name: "지능정보양자공학전공",
    department: "국방지능정보융합공학부",
    welcomeMessage: "지능정보와 양자역학의 세계에 오신 것을 환영합니다! 큐비트를 제어하고 물리적 한계를 극복할 첨단 기술 인재로 성장하세요.",
    avatarPlaceholder: "⚛️",
    avatarStyle: {
      color: "from-blue-500 to-indigo-600",
      accessory: "quantum",
      description: "미래형 양자 궤도를 연출하며 큐비트를 다루는 연구자"
    },
    choices: {
      1: [
        { id: "q_1_1", name: "[일반물리학 I 및 실험] 수강", type: "전공 기초", effects: { majorAptitude: 15, mental: -5 }, description: "고전 역학의 기초를 닦으며 물리 실험 보고서를 작성합니다." },
        { id: "q_1_2", name: "[대학수학 I] IC-PBL 문제해결 팀플", type: "전공/IC-PBL", effects: { majorAptitude: 10, networking: 10 }, description: "산업계 연계 수학 문제를 팀원들과 해결합니다." },
        { id: "q_1_3", name: "[프로그래밍기초] 파이썬/C언어 실습", type: "전공 기초", effects: { majorAptitude: 15, mental: -5 }, description: "양자 컴퓨팅 프로그래밍의 기반이 될 코딩 언어를 배웁니다." },
        { id: "q_1_4", name: "[셔틀콕 중앙동아리 & 소모임] 가입", type: "비교과/행사", effects: { extracurricular: 15, networking: 10 }, description: "동아리 부원들과 즐거운 캠퍼스 추억을 만듭니다." },
        { id: "q_1_5", name: "[제1과학기술관 1층 휴게실 휴식]", type: "휴식/교양", effects: { mental: 20 }, description: "휴게실에서 꿀 같은 낮잠을 자고 푸짐한 학식을 투어합니다." }
      ],
      2: [
        { id: "q_2_1", name: "[수리물리학 I] 복소수 및 벡터해석과제", type: "전공 심화", effects: { majorAptitude: 15, mental: -10 }, description: "복잡한 복소 평면과 벡터 해석 수식을 마스터합니다." },
        { id: "q_2_2", name: "[전자기학 I] 맥스웰 방정식 세미나", type: "전공 심화", effects: { majorAptitude: 10, dreamGauge: 5 }, description: "전자기 파동과 수식을 배웁니다." },
        { id: "q_2_3", name: "[양자 전공 소모임] 파이썬 데이터 스터디", type: "비교과/학술", effects: { majorAptitude: 5, networking: 15 }, description: "인공지능 기반의 데이터 분석 스터디를 수행합니다." },
        { id: "q_2_4", name: "[청소년 과학 멘토링] 봉사활동", type: "비교과/봉사", effects: { extracurricular: 15, dreamGauge: 5 }, description: "안산 지역 청소년들에게 과학 멘토링을 해줍니다." },
        { id: "q_2_5", name: "[사동 카페거리 스터디 & 휴식]", type: "휴식/교양", effects: { mental: 15 }, description: "카페 조명 아래서 공부하고 햇살을 만끽합니다." }
      ],
      3: [
        { id: "q_3_1", name: "[양자역학 I] 슈뢰딩거 파동방정식 해석", type: "전공 핵심", effects: { majorAptitude: 15, mental: -10 }, description: "미시 세계의 중첩 현상을 이해합니다." },
        { id: "q_3_2", name: "[양자정보기술] 큐비트 알고리즘 과제", type: "전공/IC-PBL", effects: { majorAptitude: 10, extracurricular: 10, dreamGauge: 5 }, description: "큐비트 중첩 성질을 이용한 알고리즘을 설계합니다." },
        { id: "q_3_3", name: "[학연산클러스터] 기업 연계 프로젝트", type: "산학 연계", effects: { majorAptitude: 15, extracurricular: 10 }, description: "반도체 및 양자 실무 프로젝트에 동참합니다." },
        { id: "q_3_4", name: "[전국 대학생 양자/물리 학술제] 출전", type: "비교과/공모전", effects: { extracurricular: 20, networking: 10, dreamGauge: 10 }, description: "학술제 포스터 발표를 기획합니다." },
        { id: "q_3_5", name: "[호수공원 산책 & 템플스테이]", type: "휴식/교양", effects: { mental: 25 }, description: "지친 마음을 달래기 위해 템플스테이를 떠납니다." }
      ],
      4: [
        { id: "q_4_1", name: "[양자컴퓨팅] Qiskit 프레임워크 실습", type: "전공 심화", effects: { majorAptitude: 15, dreamGauge: 10 }, description: "IBM Qiskit SDK로 양자 회로를 빌드합니다." },
        { id: "q_4_2", name: "[지능정보양자 캡스톤] 졸업 작품", type: "졸업 과제", effects: { majorAptitude: 15, extracurricular: 10, mental: -10 }, description: "양자 머신러닝 시스템을 구현합니다." },
        { id: "q_4_3", name: "[제1과학기술관 랩실] URP 학부연구생", type: "연구/실습", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "양자 얽힘 광원 제어 연구에 조력합니다." },
        { id: "q_4_4", name: "[양자정보기술 연구소] 현장 인턴십", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "양자 통신 하드웨어 인프라를 다룹니다." },
        { id: "q_4_5", name: "[졸업 전 동기들과 대부도 우정 여행]", type: "휴식/여행", effects: { mental: 30 }, description: "대부도 낙조를 바라보며 우정을 다집니다." }
      ]
    },
    quests: [
      { id: "quest_2", name: "양자 학과 과행사 총괄 기획", grade: 2, conditions: { networking: 30, extracurricular: 30 }, rewards: { networking: 20, dreamGauge: 15 }, description: "학부 행사 일일호프를 성황리에 개최합니다." },
      { id: "quest_3_1", name: "제1과학기술관 연구실 URP 학부연구생 러브콜", grade: 3, conditions: { majorAptitude: 55 }, rewards: { majorAptitude: 20, dreamGauge: 20 }, description: "연구소 보조 연구원으로 스카우트됩니다." },
      { id: "quest_4", name: "한국물리학회(KPS) 학술대회 포스터 발표", grade: 4, conditions: { majorAptitude: 65, extracurricular: 50 }, rewards: { dreamGauge: 25 }, description: "물리학 학술 대회에 참가해 포스터 발표를 수행합니다." }
    ],
    jobSearchingChoices: [
      { id: "js_1", name: "[양자정보기술 포트폴리오 정리]", type: "커리어 준비", effects: { majorAptitude: 10, dreamGauge: 10 }, description: "양자 알고리즘 코드를 깔끔하게 정리합니다." },
      { id: "js_2", name: "[양자/IT 기업 기술 면접 스터디]", type: "취업 준비", effects: { networking: 10, dreamGauge: 10 }, description: "양자 스타트업 면접을 대비합니다." },
      { id: "js_3", name: "[국방/양자 정부출연연구기관 인턴]", type: "현장 경험", effects: { extracurricular: 15, dreamGauge: 15 }, description: "연구소 단기 인턴으로 활약합니다." },
      { id: "js_4", name: "[대학원 진학 및 연구계획서 집필]", type: "연구 진로", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "세부 전공 교수님 랩실 진학을 결정합니다." }
    ]
  },

  // 5. 컴퓨터공학과
  {
    id: "comp-sci",
    name: "컴퓨터공학과",
    department: "소프트웨어융합대학",
    welcomeMessage: "코딩 실력으로 세상을 바꾸는 소프트웨어 엔지니어가 되세요! 풀스택 개발과 서버 알고리즘을 정복하세요.",
    avatarPlaceholder: "💻",
    avatarStyle: {
      color: "from-emerald-500 to-teal-600",
      accessory: "keyboard",
      description: "후드티를 입고 검은 화면 위에서 빛의 속도로 키보드를 두드리는 개발자"
    },
    choices: {
      1: [
        { id: "cs_1_1", name: "[C프로그래밍 및 실습] 포인터 격파", type: "전공 기초", effects: { majorAptitude: 15, mental: -5 }, description: "메모리 주소와 포인터 개념을 확실하게 마스터합니다." },
        { id: "cs_1_2", name: "[웹 프로그래밍 기초] 레트로 프로젝트", type: "전공 기초", effects: { majorAptitude: 10, extracurricular: 5 }, description: "클래식한 픽셀 아트 개인 홈페이지를 빌드합니다." },
        { id: "cs_1_3", name: "[컴공 융합 동아리] 가입 및 밤샘 코딩", type: "비교과/행사", effects: { extracurricular: 10, networking: 15 }, description: "동아리에 가입해 인맥을 형성합니다." },
        { id: "cs_1_4", name: "[알고리즘 소모임] 백준 100문제 도전", type: "비교과/학술", effects: { majorAptitude: 10, dreamGauge: 5 }, description: "기초 정렬과 스택 문제를 마스터합니다." },
        { id: "cs_1_5", name: "[피시방 밤샘 게임 & 스트레스 해소]", type: "휴식/교양", effects: { mental: 20 }, description: "친구들과 스트레스를 날려버립니다." }
      ],
      2: [
        { id: "cs_2_1", name: "[자료구조] 레드블랙트리 직접 구현", type: "전공 심화", effects: { majorAptitude: 15, mental: -10 }, description: "이진 탐색 트리 회전 로직을 코드로 구현합니다." },
        { id: "cs_2_2", name: "[오픈소스] Github PR 제출 및 병합", type: "비교과/학술", effects: { extracurricular: 15, dreamGauge: 5 }, description: "오픈소스 버그 픽스 PR 병합 승인을 받습니다." },
        { id: "cs_2_3", name: "[학교 IT 시스템 관리] 선발 근로", type: "비교과/근로", effects: { extracurricular: 10, networking: 10 }, description: "전산망 장애 접수를 돕고 근로 장학금을 받습니다." },
        { id: "cs_2_4", name: "[컴공 학술제 웹 개발 파트] 참여", type: "비교과/학술", effects: { majorAptitude: 5, networking: 15 }, description: "학부 학술제 웹 페이지를 배포합니다." },
        { id: "cs_2_5", name: "[호수 산책로 킥보드 드라이브]", type: "휴식/교양", effects: { mental: 15 }, description: "시원한 바람을 맞으며 기분을 전환합니다." }
      ],
      3: [
        { id: "cs_3_1", name: "[운영체제] 리눅스 커널 스레드 동기화", type: "전공 핵심", effects: { majorAptitude: 15, mental: -10 }, description: "세마포어로 교착 상태(Deadlock)를 방지합니다." },
        { id: "cs_3_2", name: "[데이터베이스] SQL 튜닝 및 인덱싱", type: "전공 핵심", effects: { majorAptitude: 10, networking: 10 }, description: "조회 쿼리 성능을 0.01초로 개선합니다." },
        { id: "cs_3_3", name: "[무박 해커톤] 3일간 프로젝트", type: "비교과/공모전", effects: { extracurricular: 20, dreamGauge: 10 }, description: "멋진 데모 앱 프로젝트를 완성합니다." },
        { id: "cs_3_4", name: "[개발 동아리 연합 테크 톡 세션]", type: "비교과/학술", effects: { networking: 15, extracurricular: 5 }, description: "테크 톡 세션을 개최하고 인맥을 확장합니다." },
        { id: "cs_3_5", name: "[호수공원 잔디밭 피크닉]", type: "휴식/교양", effects: { mental: 25 }, description: "잔디밭에 누워 힐링합니다." }
      ],
      4: [
        { id: "cs_4_1", name: "[시스템 보안] 모의 해킹 실습", type: "전공 심화", effects: { majorAptitude: 15, dreamGauge: 5 }, description: "취약한 실습 서버를 방어하는 실무를 배웁니다." },
        { id: "cs_4_2", name: "[컴퓨터공학 종합설계] 졸업 작품", type: "졸업 과제", effects: { majorAptitude: 15, extracurricular: 10, mental: -10 }, description: "AWS 클라우드 인프라 기반 졸업작품을 완성합니다." },
        { id: "cs_4_3", name: "[인공지능/비전 랩] 학부생 인턴", type: "연구/실습", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "객체 검출 모델을 직접 돌려봅니다." },
        { id: "cs_4_4", name: "[테크 스타트업 실무 인턴십]", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "실제 배포 중인 서비스를 유지보수합니다." },
        { id: "cs_4_5", name: "[대부도 칼국수 투어 & 여행]", type: "휴식/여행", effects: { mental: 30 }, description: "바다 석양을 찍으며 학부를 마무리합니다." }
      ]
    },
    quests: [
      { id: "quest_cs_2", name: "동아리 해커톤 대상 수상", grade: 2, conditions: { networking: 25, extracurricular: 30 }, rewards: { extracurricular: 20, dreamGauge: 15 }, description: "해커톤 대상 트로피를 얻습니다." },
      { id: "quest_cs_3_1", name: "유명 IT 기업 코딩 테스트 만점 통과", grade: 3, conditions: { majorAptitude: 55 }, rewards: { majorAptitude: 20, dreamGauge: 20 }, description: "대기업 코테를 만점으로 통과합니다." },
      { id: "quest_cs_4", name: "글로벌 오픈소스 핵심 컨트리뷰터 승격", grade: 4, conditions: { majorAptitude: 70, extracurricular: 50 }, rewards: { dreamGauge: 25 }, description: "전 세계 개발자의 조명을 받습니다." }
    ],
    jobSearchingChoices: [
      { id: "js_cs_1", name: "[알고리즘 코딩 테스트 연습]", type: "커리어 준비", effects: { majorAptitude: 10, dreamGauge: 10 }, description: "풀이 시간 단축 전략을 체득합니다." },
      { id: "js_cs_2", name: "[개발 블로그 & 깃허브 포트폴리오]", type: "취업 준비", effects: { extracurricular: 15, dreamGauge: 10 }, description: "가독성 높은 이력서로 가꿉니다." },
      { id: "js_cs_3", name: "[현업 시니어 멘토링 & 모의 면접]", type: "취업 준비", effects: { networking: 15, dreamGauge: 15 }, description: "시니어 개발자 멘토링을 받습니다." },
      { id: "js_cs_4", name: "[빅테크 IT 공채 서류 접수]", type: "실전 지원", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "정성스럽게 서류를 작성해 제출합니다." }
    ]
  },

  // 6. 인공지능학과
  {
    id: "ai-eng",
    name: "인공지능학과",
    department: "소프트웨어융합대학",
    welcomeMessage: "데이터에서 패턴을 찾아내고 인공지능 신경망 모델을 설계하세요! LLM, 컴퓨터 비전, 딥러닝 마스터의 길.",
    avatarPlaceholder: "🤖",
    avatarStyle: { color: "from-purple-500 to-pink-600", accessory: "keyboard", description: "GPU 서버 온도를 체크하는 연구원" },
    choices: {
      1: [
        { id: "ai_1_1", name: "[선형대수학 & 파이썬] 행렬 연산", type: "전공 기초", effects: { majorAptitude: 15, mental: -5 }, description: "벡터 공간과 NumPy 라이브러리를 다룹니다." },
        { id: "ai_1_2", name: "[인공지능개론] 머신러닝 세미나", type: "전공 기초", effects: { majorAptitude: 10, dreamGauge: 5 }, description: "회귀분석과 분류 알고리즘을 코딩해봅니다." },
        { id: "ai_1_3", name: "[AI 알고리즘 챌린지] 도전", type: "비교과/학술", effects: { majorAptitude: 10, networking: 10 }, description: "추천 시스템 문제 풀이에 도전합니다." },
        { id: "ai_1_4", name: "[AI 동아리 밤샘 스터디]", type: "비교과/행사", effects: { extracurricular: 15, networking: 10 }, description: "최신 AI 동향과 프롬프트를 이야기합니다." },
        { id: "ai_1_5", name: "[캠퍼스 숲길 산책 & 힐링]", type: "휴식/교양", effects: { mental: 20 }, description: "음악을 들으며 캠퍼스를 산책합니다." }
      ],
      2: [
        { id: "ai_2_1", name: "[딥러닝 기초] PyTorch 신경망", type: "전공 심화", effects: { majorAptitude: 15, mental: -10 }, description: "PyTorch 인공신경망을 빌드합니다." },
        { id: "ai_2_2", name: "[캐글 경진대회] 상위 10% 달성", type: "비교과/공모전", effects: { majorAptitude: 10, extracurricular: 15 }, description: "세계 데이터 분석가들과 대결합니다." },
        { id: "ai_2_3", name: "[AI 해커톤] 챗봇 서비스 개발", type: "비교과/공모전", effects: { extracurricular: 15, networking: 10 }, description: "LLM API를 연동한 챗봇을 빌드합니다." },
        { id: "ai_2_4", name: "[확률 및 통계학] 베이즈 정리", type: "전공 심화", effects: { majorAptitude: 10, dreamGauge: 5 }, description: "가설 검정 통계학 원리를 학습합니다." },
        { id: "ai_2_5", name: "[안산 영화 관람 & 맛집 탐방]", type: "휴식/교양", effects: { mental: 15 }, description: "영화 한 편을 관람하고 힐링합니다." }
      ],
      3: [
        { id: "ai_3_1", name: "[컴퓨터 비전] CNN & YOLO 객체 검출", type: "전공 핵심", effects: { majorAptitude: 15, mental: -5 }, description: "실시간 객체 인식 시스템을 구축합니다." },
        { id: "ai_3_2", name: "[자연어 처리] 트랜스포머 & Attention", type: "전공 핵심", effects: { majorAptitude: 15, dreamGauge: 10 }, description: "GPT 구조의 근간인 Attention을 파헤칩니다." },
        { id: "ai_3_3", name: "[AI 산학협력 프로젝트]", type: "산학 연계", effects: { majorAptitude: 10, extracurricular: 15 }, description: "기업 분류 문제를 해결하는 인공지능을 납품합니다." },
        { id: "ai_3_4", name: "[AI 리서치 워크숍 발표]", type: "비교과/학술", effects: { networking: 15, extracurricular: 10 }, description: "NeurIPS 학술 논문 리뷰를 스피치합니다." },
        { id: "ai_3_5", name: "[주말 캠핑 불멍 힐링]", type: "휴식/여행", effects: { mental: 25 }, description: "자연으로 떠나 지친 뇌를 식힙니다." }
      ],
      4: [
        { id: "ai_4_1", name: "[생성형 AI 모델 튜닝] LoRA & RAG", type: "전공 심화", effects: { majorAptitude: 15, dreamGauge: 10 }, description: "문서 검색 증강 파이프라인(RAG)을 완성합니다." },
        { id: "ai_4_2", name: "[인공지능 졸업 프로젝트] 멀티모달", type: "졸업 과제", effects: { majorAptitude: 15, extracurricular: 10, mental: -10 }, description: "융합 멀티모달 앱을 완성합니다." },
        { id: "ai_4_3", name: "[AI 전문 랩실 URP 학부연구생]", type: "연구/실습", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "국책 인공지능 논문에 이름을 올립니다." },
        { id: "ai_4_4", name: "[빅테크 AI 랩 여름 인턴십]", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "초거대 AI 연구 부서 실무를 경험합니다." },
        { id: "ai_4_5", name: "[동기들과 힐링 제주도 졸업 여행]", type: "휴식/여행", effects: { mental: 30 }, description: "아름다운 대학 생활의 마침표를 찍습니다." }
      ]
    },
    quests: [
      { id: "quest_ai_2", name: "데이콘/캐글 경진대회 메달 획득", grade: 2, conditions: { majorAptitude: 35, extracurricular: 25 }, rewards: { extracurricular: 20, dreamGauge: 15 }, description: "전국 규모 대회에서 동상을 받습니다." },
      { id: "quest_ai_3", name: "인공지능 주요 학술대회 논문 채택", grade: 3, conditions: { majorAptitude: 60 }, rewards: { majorAptitude: 25, dreamGauge: 20 }, description: "학부 논문이 채택되어 발표를 맡습니다." }
    ],
    jobSearchingChoices: [
      { id: "js_ai_1", name: "[AI 엔지니어링 포트폴리오 정제]", type: "커리어 준비", effects: { majorAptitude: 10, dreamGauge: 10 }, description: "모델 실험 결과를 깔끔히 정돈합니다." },
      { id: "js_ai_2", name: "[AI 연구자 모의 면접 스터디]", type: "취업 준비", effects: { networking: 15, dreamGauge: 10 }, description: "딥러닝 라이브 코딩을 연습합니다." },
      { id: "js_ai_3", name: "[AI 스타트업 MLOps 인턴 지원]", type: "실전 지원", effects: { extracurricular: 15, dreamGauge: 15 }, description: "실시간 배포 다루는 스타트업에 지원합니다." },
      { id: "js_ai_4", name: "[인공지능 대학원 진학 준비]", type: "연구 진로", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "유수 AI 대학원 진학을 확정합니다." }
    ]
  },

  // 7. 전자공학과
  {
    id: "electronics",
    name: "전자공학과",
    department: "공과대학",
    welcomeMessage: "반도체 회로와 로봇 시스템, 전자기파의 원리를 마스터하세요! 미래 하드웨어와 임베디드 융합의 핵심 주역.",
    avatarPlaceholder: "⚡",
    avatarStyle: { color: "from-amber-500 to-orange-600", accessory: "keyboard", description: "반도체 기판을 조립하는 하드웨어 마법사" },
    choices: {
      1: [
        { id: "ee_1_1", name: "[기초회로이론] 옴과 킬르히호프", type: "전공 기초", effects: { majorAptitude: 15, mental: -5 }, description: "전압과 전류 해석 능력을 기릅니다." },
        { id: "ee_1_2", name: "[C언어 및 아두이노] LED 프로젝트", type: "전공 기초", effects: { majorAptitude: 10, extracurricular: 5 }, description: "센서와 모터를 납땜해 실험합니다." },
        { id: "ee_1_3", name: "[공대 로봇 학술 소모임] 가입", type: "비교과/행사", effects: { extracurricular: 15, networking: 10 }, description: "기판 회로를 뜯어보며 친목을 도모합니다." },
        { id: "ee_1_4", name: "[공학 기초 수학] IC-PBL 과제", type: "전공/IC-PBL", effects: { majorAptitude: 10, networking: 10 }, description: "전자기 파동 과제를 팀원들과 해냅니다." },
        { id: "ee_1_5", name: "[공과대학 옥상 정원 휴식]", type: "휴식/교양", effects: { mental: 20 }, description: "바람을 쐬며 당구를 치고 쉬어갑니다." }
      ],
      2: [
        { id: "ee_2_1", name: "[전자회로 I] 트랜지스터 FET", type: "전공 심화", effects: { majorAptitude: 15, mental: -10 }, description: "반도체 등가 회로를 계산느라 밤을 샙니다." },
        { id: "ee_2_2", name: "[신호 및 시스템] 푸리에 변환", type: "전공 심화", effects: { majorAptitude: 10, dreamGauge: 5 }, description: "신호를 주파수 영역으로 변환합니다." },
        { id: "ee_2_3", name: "[라인트레이서 로봇 경진대회]", type: "비교과/공모전", effects: { extracurricular: 15, dreamGauge: 5 }, description: "자율주행 로봇을 만들어 출전합니다." },
        { id: "ee_2_4", name: "[안산 반도체 소자 현장 견학]", type: "비교과/체험", effects: { majorAptitude: 5, networking: 15 }, description: "클린룸 생산라인을 직접 견학합니다." },
        { id: "ee_2_5", name: "[고깃집 회식 & 코인 노래방]", type: "휴식/교양", effects: { mental: 15 }, description: "노래를 부르고 삼겹살을 먹습니다." }
      ],
      3: [
        { id: "ee_3_1", name: "[반도체공학] 실리콘 웨이퍼 공정", type: "전공 핵심", effects: { majorAptitude: 15, mental: -5 }, description: "웨이퍼 에칭 및 식각 공정을 이해합니다." },
        { id: "ee_3_2", name: "[임베디드 시스템] ARM 코어 제어", type: "전공 핵심", effects: { majorAptitude: 15, dreamGauge: 10 }, description: "임베디드 리눅스 기판을 제어합니다." },
        { id: "ee_3_3", name: "[반도체 기업 산학 인턴십]", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "반도체 기판 실무 디자인을 배웁니다." },
        { id: "ee_3_4", name: "[전자기학 학술 워크숍 발표]", type: "비교과/학술", effects: { networking: 15, extracurricular: 5 }, description: "무선 송수신 안테나 설계를 발표합니다." },
        { id: "ee_3_5", name: "[주말 안산 호수공원 힐링 산책]", type: "휴식/교양", effects: { mental: 25 }, description: "공원을 지치지 않게 가볍게 걷습니다." }
      ],
      4: [
        { id: "ee_4_1", name: "[VLSI 회로 설계] Verilog HDL", type: "전공 심화", effects: { majorAptitude: 15, dreamGauge: 10 }, description: "반도체 칩셋을 직접 설계합니다." },
        { id: "ee_4_2", name: "[전자공학 캡스톤] 헬스케어 디바이스", type: "졸업 과제", effects: { majorAptitude: 15, extracurricular: 10, mental: -10 }, description: "심전도 측정 임베디드 칩을 만듭니다." },
        { id: "ee_4_3", name: "[반도체 소재/소자 URP 학부연구생]", type: "연구/실습", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "학부생 연구로 실험을 수행합니다." },
        { id: "ee_4_4", name: "[삼성전자/SK하이닉스 인턴십]", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "국내 대기업 반도체 라인을 경험합니다." },
        { id: "ee_4_5", name: "[동기들과 속초 동해 바다 여행]", type: "휴식/여행", effects: { mental: 30 }, description: "동해 바다를 보며 4년을 기념합니다." }
      ]
    },
    quests: [
      { id: "quest_ee_2", name: "전국의 로봇 경진대회 우수상", grade: 2, conditions: { majorAptitude: 35, extracurricular: 25 }, rewards: { extracurricular: 20, dreamGauge: 15 }, description: "자율주행 로봇으로 경진대회 상을 받습니다." },
      { id: "quest_ee_3", name: "반도체 회로 설계 공모전 대상", grade: 3, conditions: { majorAptitude: 60 }, rewards: { majorAptitude: 25, dreamGauge: 20 }, description: "수석 설계로 공모전 대상을 안습니다." }
    ],
    jobSearchingChoices: [
      { id: "js_ee_1", name: "[반도체 회로 설계 포트폴리오]", type: "커리어 준비", effects: { majorAptitude: 10, dreamGauge: 10 }, description: "Verilog 설계 결과를 정리합니다." },
      { id: "js_ee_2", name: "[삼성/SK/LG 엔지니어 직무 면접]", type: "취업 준비", effects: { networking: 15, dreamGauge: 15 }, description: "전자기학 및 회로 질문을 대비합니다." },
      { id: "js_ee_3", name: "[임베디드 스타트업 SW/HW 지원]", type: "실전 지원", effects: { extracurricular: 15, dreamGauge: 10 }, description: "하드웨어 융합 회사에 지원합니다." },
      { id: "js_ee_4", name: "[전자공학 대학원 진학 확정]", type: "연구 진로", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "반도체 소자 연구실 진학을 결정합니다." }
    ]
  },

  // 8. 경영학부
  {
    id: "business",
    name: "경영학부",
    department: "경영대학",
    welcomeMessage: "비즈니스 인사이트와 리더십으로 세상을 이끄세요! 재무, 마케팅, 스타트업 창업 및 법경영 전략의 중심.",
    avatarPlaceholder: "📊",
    avatarStyle: { color: "from-sky-500 to-blue-700", accessory: "keyboard", description: "슬랙과 엑셀 피벗테이블로 비즈니스를 이끄는 PM" },
    choices: {
      1: [
        { id: "bs_1_1", name: "[경영학원론 & 회계원리] 수강", type: "전공 기초", effects: { majorAptitude: 15, mental: -5 }, description: "재무제표와 분개 기입법 기초를 배웁니다." },
        { id: "bs_1_2", name: "[마케팅 원론] 브랜드 분석 IC-PBL", type: "전공/IC-PBL", effects: { majorAptitude: 10, extracurricular: 5 }, description: "유명 브랜드의 마케팅 믹스 4P를 분석합니다." },
        { id: "bs_1_3", name: "[경영대 창업학회 & 마케팅 동아리]", type: "비교과/행사", effects: { extracurricular: 10, networking: 15 }, description: "학회 부원들과 스터디를 시작합니다." },
        { id: "bs_1_4", name: "[기업 ESG 경영 아이디어 공모전]", type: "비교과/공모전", effects: { extracurricular: 15, dreamGauge: 5 }, description: "친환경 기업 마케팅 기획서를 작성합니다." },
        { id: "bs_1_5", name: "[경영관 카페 테라스 휴식]", type: "휴식/교양", effects: { mental: 20 }, description: "테라스에서 커피를 마시며 여유를 즐깁니다." }
      ],
      2: [
        { id: "bs_2_1", name: "[재무관리] NPV와 IRR 자본 예산 계산", type: "전공 심화", effects: { majorAptitude: 15, mental: -10 }, description: "복잡한 현금 흐름 할인율을 계산합니다." },
        { id: "bs_2_2", name: "[스타트업 BM 기획 및 피칭] 실습", type: "전공 심화", effects: { majorAptitude: 10, dreamGauge: 10 }, description: "비즈니스 모델 데크를 만들어 발표합니다." },
        { id: "bs_2_3", name: "[대학생 창업 경진대회] 출사표", type: "비교과/공모전", effects: { extracurricular: 20, dreamGauge: 10 }, description: "실전 모의 투자 유치 피칭을 수행합니다." },
        { id: "bs_2_4", name: "[경영대 학생회 일일호프 총괄]", type: "비교과/리더십", effects: { networking: 20, mental: -5 }, description: "행사를 관장하며 축제 기획 경험을 쌓습니다." },
        { id: "bs_2_5", name: "[주말 안산 근교 맛집 투어]", type: "휴식/교양", effects: { mental: 15 }, description: "친구들과 스트레스를 맛있는 음식으로 풉니다." }
      ],
      3: [
        { id: "bs_3_1", name: "[조직행동론 & 인적자원관리]", type: "전공 핵심", effects: { majorAptitude: 15, networking: 5 }, description: "조직원의 동기부여 이론을 습득합니다." },
        { id: "bs_3_2", name: "[전략경영] 하버드 케이스 스터디", type: "전공 핵심", effects: { majorAptitude: 15, dreamGauge: 5 }, description: "글로벌 기업들의 성패 사례를 토의합니다." },
        { id: "bs_3_3", name: "[VC 벤처캐피탈 인턴십]", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "스타트업 IR 자료를 심사하고 멘토링합니다." },
        { id: "bs_3_4", name: "[경영대 학술제 비즈니스 데크 발표]", type: "비교과/학술", effects: { networking: 15, extracurricular: 5 }, description: "전교생 앞에서 신사업 아이템을 발표합니다." },
        { id: "bs_3_5", name: "[호수공원 산책 & 마음 정리]", type: "휴식/교양", effects: { mental: 25 }, description: "머리를 식히고 생각을 정리합니다." }
      ],
      4: [
        { id: "bs_4_1", name: "[경영 캡스톤] 실전 창업 및 서비스 런칭", type: "졸업 과제", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "실제 서비스를 출시하고 첫 매출을 냅니다." },
        { id: "bs_4_2", name: "[CPA / 변리사 1차 고시반 공부]", type: "고시 준비", effects: { majorAptitude: 15, mental: -10 }, description: "자격증 및 고시 준비에 집중합니다." },
        { id: "js_bs_3", name: "[대기업 / 외국계 컨설팅 인턴십]", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "전략 컨설턴트로서 실무 프로젝트를 수행합니다." },
        { id: "bs_4_4", name: "[경영대 졸업 페스티벌 개최]", type: "졸업 행사", effects: { networking: 15, mental: 10 }, description: "졸업생 동문들과 네트워크 파티를 엽니다." },
        { id: "bs_4_5", name: "[동기들과 제주도 졸업 여행]", type: "휴식/여행", effects: { mental: 30 }, description: "제주도 바다에서 젊음을 추억합니다." }
      ]
    },
    quests: [
      { id: "quest_bs_2", name: "전국 대학생 창업 경진대회 대상", grade: 2, conditions: { networking: 35, extracurricular: 25 }, rewards: { extracurricular: 20, dreamGauge: 15 }, description: "모의 투자 유치 시뮬레이션 대상을 받습니다." },
      { id: "quest_bs_3", name: "시드 투자 유치 성공 (스타트업 대표)", grade: 3, conditions: { majorAptitude: 60 }, rewards: { majorAptitude: 25, dreamGauge: 20 }, description: "VC로부터 첫 엔젤 시드 투자를 유치합니다." }
    ],
    jobSearchingChoices: [
      { id: "js_bs_1", name: "[스타트업 PM / 기획자 포트폴리오]", type: "커리어 준비", effects: { majorAptitude: 10, dreamGauge: 10 }, description: "서비스 기획서와 역량서를 정리합니다." },
      { id: "js_bs_2", name: "[전략컨설팅 / 대기업 케이스 면접]", type: "취업 준비", effects: { networking: 15, dreamGauge: 15 }, description: "비즈니스 문제 해결 면접을 준비합니다." },
      { id: "js_bs_3_x", name: "[기획 / 마케팅 직무 실전 이력서]", type: "실전 지원", effects: { extracurricular: 15, dreamGauge: 10 }, description: "대기업 공채 서류를 접수합니다." },
      { id: "js_bs_4", name: "[자기 자본 스타트업 정식 창업]", type: "창업 진로", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "정식 주식회사를 설립하고 대표로 출범합니다." }
    ]
  },

  // 9. ICT디자인학부
  {
    id: "ict-design",
    name: "ICT디자인학부",
    department: "디자인대학",
    welcomeMessage: "기술과 감성을 조합하는 UI/UX 및 영상 미디어 프로덕트 디자이너가 되세요! 피그마와 픽셀 미디어의 가치.",
    avatarPlaceholder: "🎨",
    avatarStyle: { color: "from-rose-500 to-pink-600", accessory: "keyboard", description: "태블릿펜을 들고 피그마 디자인 시스템을 작업하는 디자이너" },
    choices: {
      1: [
        { id: "id_1_1", name: "[디자인 조형 기초 & 피그마] 수강", type: "전공 기초", effects: { majorAptitude: 15, mental: -5 }, description: "레이아웃과 그리드 시스템 원리를 배웁니다." },
        { id: "id_1_2", name: "[디지털 그래픽스] 픽셀 도트 아트 프로젝트", type: "전공 기초", effects: { majorAptitude: 10, extracurricular: 5 }, description: "레트로 8비트 캐릭터 픽셀 그래픽을 그립니다." },
        { id: "id_1_3", name: "[디자인 전시 학회] 동아리 활동", type: "비교과/행사", effects: { extracurricular: 10, networking: 15 }, description: "동아리 부원들과 전시회를 관람합니다." },
        { id: "id_1_4", name: "[웹/앱 UI 디자인 공모전] 도전", type: "비교과/공모전", effects: { extracurricular: 15, dreamGauge: 5 }, description: "모바일 앱 시안 3D 와이어프레임을 짭니다." },
        { id: "id_1_5", name: "[디자인관 조형 작업실 카페 휴식]", type: "휴식/교양", effects: { mental: 20 }, description: "음악을 들으며 스케치북에 낙서를 하고 쉬어갑니다." }
      ],
      2: [
        { id: "id_2_1", name: "[UI/UX 인터랙션 디자인] 피그마 프로토타입", type: "전공 심화", effects: { majorAptitude: 15, mental: -10 }, description: "마우스 호버 애니메이션과 프로토타이핑을 완성합니다." },
        { id: "id_2_2", name: "[3D 그래픽 및 블렌더 실습]", type: "전공 심화", effects: { majorAptitude: 10, dreamGauge: 5 }, description: "3D 렌더링 텍스처를 씌우고 모션을 만듭니다." },
        { id: "id_2_3", name: "[전국 대학생 UX 공모전] 참전", type: "비교과/공모전", effects: { extracurricular: 15, dreamGauge: 10 }, description: "사용자 리서치 보고서를 첨부해 출품합니다." },
        { id: "id_2_4", name: "[디자인 전시 부스 도슨트 봉사]", type: "비교과/봉사", effects: { extracurricular: 10, networking: 15 }, description: "전시 관람객들에게 디자인 콘셉트를 설명합니다." },
        { id: "id_2_5", name: "[전시회 관람 & 사동 브런치 카페]", type: "휴식/교양", effects: { mental: 15 }, description: "인사이트 가득한 전시회를 보고 힐링합니다." }
      ],
      3: [
        { id: "3_1", name: "[브랜드 디자인 시스템] 구축과 가이드라인", type: "전공 핵심", effects: { majorAptitude: 15, dreamGauge: 5 }, description: "컬러 팔레트와 폰트 토큰 디자인 시스템을 만듭니다." },
        { id: "id_3_2", name: "[컴공과 연합 IT 서비스 런칭 프로젝트]", type: "산학 연계", effects: { majorAptitude: 10, extracurricular: 15 }, description: "개발자들과 실제 작동하는 모바일 앱을 배포합니다." },
        { id: "id_3_3", name: "[디자인 에이전시 / IT기업 인턴십]", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "현업 UI/UX 팀에서 리얼 서비스 화면을 디자인합니다." },
        { id: "id_3_4", name: "[디자인 학술제 과제 전시 스피치]", type: "비교과/행사", effects: { networking: 15, extracurricular: 5 }, description: "동문들 앞에서 디자인 의도를 스피치합니다." },
        { id: "id_3_5", name: "[호수공원 스케치 산책]", type: "휴식/교양", effects: { mental: 25 }, description: "공원을 거닐며 새로운 영감을 수집합니다." }
      ],
      4: [
        { id: "id_4_1", name: "[ICT디자인 졸업전시회] 캡스톤 런칭", type: "졸업 전시", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "부스에 피그마 화면과 3D 렌더링 작을 전시합니다." },
        { id: "id_4_2", name: "[포트폴리오 비핸스/노션 대공개]", type: "졸업 과제", effects: { majorAptitude: 15, extracurricular: 10 }, description: "글로벌 디자이너 커뮤니티에 작업물을 올립니다." },
        { id: "id_4_3", name: "[라인/쿠팡 UX디자인팀 현장 인턴]", type: "현장 경험", effects: { extracurricular: 20, dreamGauge: 10 }, description: "빅테크 프로덕트 디자이너들과 협업합니다." },
        { id: "id_4_4", name: "[디자인 학부 졸업 축하 파티]", type: "학부 행사", effects: { networking: 15, mental: 10 }, description: "4년간 함께 밤샘 작업한 동문들과 축배를 듭니다." },
        { id: "id_4_5", name: "[동기들과 속초 동해 바다 힐링 여행]", type: "휴식/여행", effects: { mental: 30 }, description: "동해 바다의 일출을 보며 마침표를 찍습니다." }
      ]
    },
    quests: [
      { id: "quest_id_2", name: "Red Dot/IF 디자인 어워드 입선", grade: 2, conditions: { majorAptitude: 35, extracurricular: 25 }, rewards: { extracurricular: 20, dreamGauge: 15 }, description: "국제 디자인 어워드에서 우수작으로 평가받습니다." },
      { id: "quest_id_3", name: "IT 서비스 UI/UX 디자인 시스템 모바일 대박", grade: 3, conditions: { majorAptitude: 60 }, rewards: { majorAptitude: 25, dreamGauge: 20 }, description: "디자인한 앱이 앱스토어 메인에 피처드됩니다." }
    ],
    jobSearchingChoices: [
      { id: "js_id_1", name: "[피그마 & 노션 포트폴리오 웹사이트]", type: "커리어 준비", effects: { majorAptitude: 10, dreamGauge: 10 }, description: "완벽한 디자인 케이스 스터디를 준비합니다." },
      { id: "js_id_2", name: "[IT 프로덕트 디자이너 실무 면접 스터디]", type: "취업 준비", effects: { networking: 15, dreamGauge: 15 }, description: "디자인 포트폴리오 발표 면접을 대독합니다." },
      { id: "js_id_3", name: "[에이전시 / 에듀테크 UI/UX 지원]", type: "실전 지원", effects: { extracurricular: 15, dreamGauge: 10 }, description: "채용 공고 서류를 최종 제출합니다." },
      { id: "js_id_4", name: "[디자인 스튜디오 창업 및 대표 출범]", type: "창업 진로", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "독자적인 디자이너 스튜디오를 설립합니다." }
    ]
  },

  // 10. 바이오생명공학과
  {
    id: "biotech",
    name: "바이오생명공학과",
    department: "생명나노공학대학",
    welcomeMessage: "유전자 가위, 신약 개발 및 바이오 헬스케어의 미래를 개척하세요! 분자생물학과 첨단 바이오 칩의 조화.",
    avatarPlaceholder: "🧬",
    avatarStyle: { color: "from-emerald-600 to-green-700", accessory: "keyboard", description: "현미경과 시약을 들고 세포 배양을 관찰하는 바이오 연구원" },
    choices: {
      1: [
        { id: "bt_1_1", name: "[일반생물학 & 화학] 수강 및 생물 실험", type: "전공 기초", effects: { majorAptitude: 15, mental: -5 }, description: "세포 구조와 광합성 생화학 수식을 익힙니다." },
        { id: "bt_1_2", name: "[유기화학 기초] 분자 구조 그리기", type: "전공 기초", effects: { majorAptitude: 10, extracurricular: 5 }, description: "벤젠 고리와 분자 반응 메커니즘을 익힙니다." },
        { id: "bt_1_3", name: "[생명대 실험 학술 소모임] 활동", type: "비교과/행사", effects: { extracurricular: 10, networking: 15 }, description: "실험실 선배들과 오리엔테이션을 가집니다." },
        { id: "bt_1_4", name: "[바이오 헬스케어 아이디어 공모전]", type: "비교과/공모전", effects: { extracurricular: 15, dreamGauge: 5 }, description: "스마트 진단 바이오 센서 콘셉트를 짭니다." },
        { id: "bt_1_5", name: "[생명나노관 옥상 정원 휴식]", type: "휴식/교양", effects: { mental: 20 }, description: "정원에서 차 한 잔을 마시며 머리를 식힙니다." }
      ],
      2: [
        { id: "bt_2_1", name: "[분자생물학] DNA 추출 및 PCR 실습", type: "전공 심화", effects: { majorAptitude: 15, mental: -10 }, description: "유전자 증폭 PCR 장비를 돌리며 밤을 지새웁니다." },
        { id: "bt_2_2", name: "[미생물학 & 세포배양] 바이오 실험", type: "전공 심화", effects: { majorAptitude: 10, dreamGauge: 5 }, description: "배양기 안의 미생물 성장을 정밀 측정합니다." },
        { id: "bt_2_3", name: "[송도 바이오 클러스터 현장 견학]", type: "비교과/체험", effects: { extracurricular: 15, networking: 10 }, description: "삼성바이오로직스 생산 라인을 직관합니다." },
        { id: "bt_2_4", name: "[바이오 봉사단 멘토링 활동]", type: "비교과/봉사", effects: { extracurricular: 10, dreamGauge: 5 }, description: "청소년들에게 생명과학의 신비를 안내합니다." },
        { id: "bt_2_5", name: "[영화 관람 & 안산 근교 맛집]", type: "휴식/교양", effects: { mental: 15 }, description: "영화도 보고 맛있는 파스타를 먹습니다." }
      ],
      3: [
        { id: "bt_3_1", name: "[유전공학] CRISPR 유전자 가위 실험", type: "전공 핵심", effects: { majorAptitude: 15, dreamGauge: 10 }, description: "표적 유전자를 정밀 교정하는 실험을 수행합니다." },
        { id: "bt_3_2", name: "[신약개발학] 컴퓨터 신약 도킹 시뮬레이션", type: "산학 연계", effects: { majorAptitude: 10, extracurricular: 15 }, description: "단백질 표적에 신약 후보 물질을 피팅합니다." },
        { id: "bt_3_3", name: "[제약 바이오 기업 산학 인턴십]", type: "산학 연계", effects: { extracurricular: 20, dreamGauge: 10 }, description: "제약회사 품질 관리 및 연구소 인턴을 수행합니다." },
        { id: "bt_3_4", name: "[바이오학술제 논문 포스터 발표]", type: "비교과/행사", effects: { networking: 15, extracurricular: 5 }, description: "학부생 연구 결과를 동문들에게 발표합니다." },
        { id: "bt_3_5", name: "[호수공원 산책 & 템플스테이]", type: "휴식/여행", effects: { mental: 25 }, description: "자연 속에서 지친 머리와 몸을 치유합니다." }
      ],
      4: [
        { id: "bt_4_1", name: "[바이오공학 캡스톤] 진단키트 런칭", type: "졸업 과제", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "초고속 바이오 진단 시약 키트를 완성합니다." },
        { id: "bt_4_2", name: "[바이오 학술지 논문 게재 심사]", type: "연구 실적", effects: { majorAptitude: 15, extracurricular: 10 }, description: "생명공학 연구 논문 심사를 통과합니다." },
        { id: "bt_4_3", name: "[국립 생명공학 연구원 URP 학부연구생]", type: "현장 경험", effects: { extracurricular: 20, dreamGauge: 10 }, description: "국책 바이오 연구 과제에 참여합니다." },
        { id: "bt_4_4", name: "[바이오 학부 졸업 축하 파티]", type: "학부 행사", effects: { networking: 15, mental: 10 }, description: "4년간 함께한 학우들과 마지막 파티를 합니다." },
        { id: "bt_4_5", name: "[동기들과 제주도 졸업 우정 여행]", type: "휴식/여행", effects: { mental: 30 }, description: "제주도 바다에서 지난 추억을 새깁니다." }
      ]
    },
    quests: [
      { id: "quest_bt_2", name: "전국 바이오 아이디어 공모전 대상", grade: 2, conditions: { majorAptitude: 35, extracurricular: 25 }, rewards: { extracurricular: 20, dreamGauge: 15 }, description: "바이오 헬스케어 아이디어로 대상을 수상합니다." },
      { id: "quest_bt_3", name: "유전공학 연구 논문 학술지 게재", grade: 3, conditions: { majorAptitude: 60 }, rewards: { majorAptitude: 25, dreamGauge: 20 }, description: "유전자 가위 관련 연구 논문이 학술지에 실립니다." }
    ],
    jobSearchingChoices: [
      { id: "js_bt_1", name: "[제약/바이오 연구원 포트폴리오]", type: "커리어 준비", effects: { majorAptitude: 10, dreamGauge: 10 }, description: "실험 노트와 분석 기술서를 정돈합니다." },
      { id: "js_bt_2", name: "[글로벌 제약사 연구원 면접 스터디]", type: "취업 준비", effects: { networking: 15, dreamGauge: 15 }, description: "분자생물학 직무 면접을 대비합니다." },
      { id: "js_bt_3", name: "[바이오 헬스케어 스타트업 인턴 지원]", type: "실전 지원", effects: { extracurricular: 15, dreamGauge: 10 }, description: "신약 연구 부서에 서류를 제출합니다." },
      { id: "js_bt_4", name: "[생명공학 대학원 진학 확정]", type: "연구 진로", effects: { majorAptitude: 15, dreamGauge: 15 }, description: "세부 연구실 대학원 과정을 결정합니다." }
    ]
  }
];
