const BUDGET_DATA = {
  total: {
    title: '총괄 규모 (회계별 비교)',
    rows: [
      { label: '총계', y27: '19조 3,513억 원', share: '100.0%', y26: '17조 9,311억 원', delta: '+1조 4,202억 원', rate: '+7.9%', v27: 193513, v26: 179311, isTotal: true },
      { label: '일반회계', y27: '15조 5,276억 원', share: '80.2%', y26: '14조 4,046억 원', delta: '+1조 1,230억 원', rate: '+7.8%', v27: 155276, v26: 144046 },
      { label: '특별회계', y27: '3조 8,237억 원', share: '19.8%', y26: '3조 5,265억 원', delta: '+2,972억 원', rate: '+8.4%', v27: 38237, v26: 35265 },
      { label: '└ 공기업', y27: '8,941억 원', share: '4.6%', y26: '9,214억 원', delta: '-273억 원', rate: '-3.0%', v27: 8941, v26: 9214 },
      { label: '└ 기타', y27: '2조 9,296억 원', share: '15.2%', y26: '2조 6,051억 원', delta: '+3,245억 원', rate: '+12.5%', v27: 29296, v26: 26051 }
    ]
  },
  revenue: {
    title: '재원별 규모 (세입 비교)',
    rows: [
      { label: '국고보조금 (이전)', y27: '7조 7,927억 원', share: '40.3%', y26: '7조 806억 원', delta: '+7,121억 원', rate: '+10.1%', v27: 77927, v26: 70806 },
      { label: '지방세 (자체)', y27: '5조 3,845억 원', share: '27.8%', y26: '5조 3,508억 원', delta: '+337억 원', rate: '+0.6%', v27: 53845, v26: 53508 },
      { label: '지방교부세 (이전)', y27: '2조 4,137억 원', share: '12.5%', y26: '1조 8,832억 원', delta: '+5,305억 원', rate: '+28.2%', v27: 24137, v26: 18832 },
      { label: '보전수입 등 내부거래', y27: '1조 7,769억 원', share: '9.2%', y26: '1조 6,069억 원', delta: '+1,700억 원', rate: '+10.6%', v27: 17769, v26: 16069 },
      { label: '세외수입 (자체)', y27: '1조 1,585억 원', share: '6.0%', y26: '1조 2,142억 원', delta: '-557억 원', rate: '-4.6%', v27: 11585, v26: 12142 },
      { label: '지방채 (기금 별도)', y27: '8,250억 원', share: '4.2%', y26: '7,954억 원', delta: '+296억 원', rate: '+3.7%', v27: 8250, v26: 7954 }
    ]
  }
};

const PILLARS = [
  {
    id: '해양수도',
    num: 'PILLAR 01',
    name: '세계를 연결하는 해양수도',
    budget27: '1조 89억 원',
    budget26: '7,716억 원',
    growth: '+30.7%',
    summary: '해운기업 유치·북극항로 거점화, 해양 AI 대전환, 글로벌 관광·마이스, 생활체육 인프라를 집중 육성합니다.',
    subs: [
      {
        title: '1. 해양수도 부산 핵심 기반 구축',
        budget: '2,645억 원 (+879억)',
        bullets: [
          '기업 유치·이전: 해운기업 이전 지원(신규 20억, 1인 200만원 이주정착금), 유치기업 보조금(377억), 지방투자촉진 보조금(343억)',
          '북극항로·물류거점: 북극항로 시범운항 유류비(신규 5억), 연관산업 생태계(신규 5억), 국제물류진흥지역·가덕도 공항복합도시(신규 5·6억), 부울경 TRX 타당성(신규 7억)',
          '해양문화·산업: 북항 돔 아레나 전략(신규 4억), 함정 MRO(신규 38억), 암남동 방재호안(250억), 수산식품 클러스터(262억)'
        ]
      },
      {
        title: '2. 해양 AI 대전환 선도도시',
        budget: '1,040억 원 (+358억)',
        bullets: [
          '해양·제조 AI: K-해양 AI벨트 실행계획(신규 5억), 명지녹산 에코마린 AX 실증산단(26억), 엣지 AI 데이터 실증센터(신규 21억), AI 공조부품 인프라(신규 18억)',
          '중소·소상공인·시민 확산: 중소기업 맞춤형 AI 에이전트(신규 5억), 소상공인 AI 플랫폼(신규 5억), 지능형 교통 신호체계(신규 19억), 청년 AI 허브(신규 8억)'
        ]
      },
      {
        title: '3. 세계가 찾는 라이프스타일 관광도시',
        budget: '4,028억 원 (+615억)',
        bullets: [
          '수용태세·숙박: 관광수용태세 개선(1억→120억), 유라시아플랫폼 글로벌 관광거점(신규 18억), 노후 숙박시설 밸류업(1,000억 대출 이차보전), 부산형 관광숙박업 전환(신규 16억)',
          '크루즈·마이스: 해운대 글로벌 관광특구(신규 20억), 벡스코 제3전시장 본공사(190억), 세계항구도시협회 총회(신규 14억), 부산문화재단 기초예술(179억)'
        ]
      },
      {
        title: '4. 시민 체감 모두의 스포츠 도시',
        budget: '2,376억 원 (+521억)',
        bullets: [
          '생활체육 인프라: 유휴 공공용지 생활체육시설 10개소(80억), 동네체육센터 리모델링 10개소(신규 20억), 부산 반다비 체육센터(66억), 엄궁 국민체육센터(20억 마무리)',
          '여가·대회: 양산~다대포·가덕도 에코로드(신규 6억), 화명 야외수영장 4계절 놀이시설(31억), 부산브릿지마라톤(신규 7억), 전국 생활체육대축전(신규 93억)'
        ]
      }
    ]
  },
  {
    id: '혁신경제',
    num: 'PILLAR 02',
    name: '미래를 열어가는 혁신경제도시',
    budget27: '1조 32억 원',
    budget26: '8,030억 원',
    growth: '+24.9%',
    summary: '민생경제 활력, 첨단 산업·창업 생태계, 지역 자율 R&D와 공유대학, 청년 일자리·주거 패키지를 강화합니다.',
    subs: [
      {
        title: '1. 민생경제 활력 제고',
        budget: '3,858억 원 (+1,420억)',
        bullets: [
          '지역소비·상권: 지역사랑상품권 연중 10% 캐시백·월 50만 원 한도 총 1조 5천억 원 발행(1,200억), 1만 원 임대료 빈점포 다시채움(신규 5억, 50개 점포)',
          '금융지원: 1조 3,220억 원 규모 소상공인·중소기업 정책자금(소상공인특별자금 이차보전 663억, 중소기업운전자금 465억), 부산신용보증재단 출연(52억)'
        ]
      },
      {
        title: '2. 지역산업 혁신생태계 조성',
        budget: '1,343억 원 (+95억)',
        bullets: [
          '창업 인프라: 부산 그린스타트업타운(30억 마무리), 글로벌 창업허브 부산(20억 마무리), 해양수도 벤처펀드 조성(신규 50억)',
          '첨단산단 고도화: 전력반도체 특화단지 테스트베드(151억), SMR 보조기기 제작지원센터(24억), 28개 산단 유치업종 확대(신규 6억), 서부산스마트밸리 문화선도산단(신규 15억)'
        ]
      },
      {
        title: '3. 미래성장 인재·연구혁신',
        budget: '3,742억 원 (+40억)',
        bullets: [
          'R&D·대학: 동남권 지역자율 R&D(신규 15억), 동남권 공유대학 운영(신규 45억, 부산대 지원), 지역성장 인재양성체계(1,440억), 부산청년미래인재학교(신규 15억)',
          '연구시설 개소: 탄성소재연구소 관리·운영(신규 8억, \'27 하반기 개소), 중입자가속기 구축 지원(2억 마무리, \'27년 말 중입자치료센터 개소)'
        ]
      },
      {
        title: '4. 청년이 모여드는 미래도시',
        budget: '1,089억 원 (+447억)',
        bullets: [
          '일자리·경력: 중소기업 청년 근속장려금(35억, 2년간 최대 240만 원), 부산청년 첫경력 보장사업(공공형 300명 84억 / 민간형 700명 177억)',
          '주거·자산: 임차보증금 대출이자 지원(25억), 청년 월세플러스(신규 25억, 월 20만 원), 청년 자산형성 지원(187억, 7천 명), 청년 자기 탐색 보장제(신규 2억)'
        ]
      }
    ]
  },
  {
    id: '균형성장',
    num: 'PILLAR 03',
    name: '어디나 살기좋은 균형성장도시',
    budget27: '1조 7,519억 원',
    budget26: '1조 5,534억 원',
    growth: '+12.8%',
    summary: '도시공간 혁신, 스마트 재난·안전망, 저탄소 그린·파크시티, 부산형 대중교통 통합패스 일원화를 추진합니다.',
    subs: [
      {
        title: '1. 미래지향적 도시공간 혁신',
        budget: '3,906억 원 (+146억)',
        bullets: [
          '도로·교통망: 중앙대로 확장공사 마무리(558억, \'27.6 준공), 엄궁대교(530억), 승학터널(286억), 수정산터널 민자 재정지원(186억, \'27.4 무료화)',
          '도시계획·재생: 2040년 부산도시기본계획 재정비(신규 5억), 도시공간혁신 마스터플랜(신규 2억), 도시재생 12곳(15분 우리동네 망미 69억 등)'
        ]
      },
      {
        title: '2. 현장중심 스마트 안전도시',
        budget: '2,009억 원 (+437억)',
        bullets: [
          '화재·소방: 공장·창고 화재안전 실태조사(신규 24억, 9,083동), 특수구급차 21대 교체(38억), 소방차량 16대 교체 및 소방정 건조(55억)',
          '자연재난 정비: 자연재해위험지 16곳(민락1지구 58억 등), 풍수해 생활권 3곳(반여1지구 49억 등), 붕괴위험지 3곳(영선3지구 12억 등)'
        ]
      },
      {
        title: '3. 저탄소 그린·파크시티 조성',
        budget: '4,570억 원 (+1,001억)',
        bullets: [
          '기후·친환경: 시민 기후보험 가입 지원(신규 8억, 진단비 10만·사망위로금 300만 원), 전기자동차 9,400대 구매지원(903억)',
          '환경·녹색공간: 동천본류 비점오염 저감(133억), 동물원 시설 개선(신규 30억), 어린이대공원 노후관로(신규 17억), 사상숲체험 교육관(33억 마무리)'
        ]
      },
      {
        title: '4. 지속가능한 시민교통 체계 구축',
        budget: '7,034억 원 (+401억)',
        bullets: [
          '부산형 대중교통 통합패스: 동백패스(200억)와 K-패스(555억)를 \'27년 5월부터 부산형 대중교통 통합패스로 일원화',
          '철도·안전: 도시철도 양산선 개통(\'27.1 운영) 및 2호선 연결구간 운영 지원(신규 38억), 교통안전시설·노면표시 30km 정비(33억)'
        ]
      }
    ]
  },
  {
    id: '시민행복',
    num: 'PILLAR 04',
    name: '모두가 건강한 시민행복도시',
    budget27: '9조 540억 원',
    budget26: '8조 946억 원',
    growth: '+11.9%',
    summary: '두터운 복지·통합돌봄, 기초연금·어르신 일자리, 결혼·출산·보육 파격 지원, 소아·응급 필수의료를 확충합니다.',
    subs: [
      {
        title: '1. 두터운 복지로 함께하는 상생도시',
        budget: '4조 3,438억 원 (+5,928억)',
        bullets: [
          '돌봄·긴급복지: 부산형 통합돌봄 확대(1만 4천→2만 명, 160억), 위기가구 생계비 30만 원 선지급 \'우선드림긴급복지\' 신설(긴급복지 372억)',
          '장애인·주거취약: 장애인연금 대상 확대(3급 단일장애인까지, 1,212억), 발달장애인 배상책임보험(신규 7억), 전세피해 임차인 월세 지원 연장(2→3년, 16억)'
        ]
      },
      {
        title: '2. 활기찬 내일을 여는 행복도시',
        budget: '3조 332억 원 (+2,317억)',
        bullets: [
          '노후·신중년·보훈: 기초연금 인상(34만 9천→38만 원, 2조 3,931억), 노인요양시설 종사자 복지수당 확대(29억), 50+복합지원센터(신규 19억), 시니어 커리어링크(신규 4억), 보훈명예수당 인상(월 5만→6만 원, 45억)'
        ]
      },
      {
        title: '3. 따뜻한 가정을 지키는 돌봄도시',
        budget: '1조 3,847억 원 (+1,053억)',
        bullets: [
          '결혼·출산: 혼인지원금(신규 118억, 가구당 100만 원), 아이맞이 지원금(신규 330억, 첫째 1,000만·둘째 1,200만·셋째 이후 1,500만 원)',
          '보육·아동·청소년: 영아반 교사 대 아동비율 개선(신규 341억), 아동수당 만 10세 미만 확대(1,976억), 아동기본수당 신설(신규 133억, 월 20만 원), 공공생리대 지원(신규 22억)'
        ]
      },
      {
        title: '4. 건강한 삶을 지키는 안심도시',
        budget: '2,923억 원 (+296억)',
        bullets: [
          '소아·산모 의료: 산모신생아 건강관리 확대(7,500→11,000명, 171억), 해돋이 어린이병원 2곳(신규 4억), 24시간 소아응급진료기관 확대(1→2곳), 부산 어린이병원 건립(\'27 착공, 100억)',
          '응급·필수의료: 부산형 응급환자 이송체계(순차진료제 1,200→2,370명, 13억), 계약형 지역필수의사제(신규 13억, 전문의 26명 지원)'
        ]
      }
    ]
  }
];

const POLICIES = [
  { pillar: '해양수도', status: '신규', name: '해운기업 이전 지원', budget: '20억 원 (신규)', desc: '직원·동반가족 1인당 200만 원 이주정착금 등 7개 항목 지원' },
  { pillar: '해양수도', status: '신규', name: 'K-해양 AI벨트 세부 실행계획', budget: '5억 원 (신규)', desc: '부산항 피지컬 AI 대전환 및 항만·국방·조선·문화 4대 분야 국비 유치' },
  { pillar: '해양수도', status: '확대', name: '관광수용태세 개선사업', budget: '120억 원 (전년 1억)', desc: '유라시아플랫폼 글로벌 관문 조성 및 부산형 관광숙박업 전환 연계' },
  { pillar: '해양수도', status: '신규', name: '전국(장애인) 생활체육대축전', budget: '93억 원 (신규)', desc: '2027 부산브릿지마라톤·동네체육센터 리모델링과 함께 생활체육 저변 확대' },
  { pillar: '혁신경제', status: '확대', name: '지역사랑상품권 발행 지원', budget: '1,200억 원 (총 1.5조 발행)', desc: '연중 10% 캐시백·월 50만 원 한도 적용으로 골목상권 소비 진작' },
  { pillar: '혁신경제', status: '신규', name: '해양수도 벤처펀드 조성', budget: '50억 원 (신규)', desc: '그린스타트업타운·글로벌 창업허브 마무리와 연계한 혁신 창업 투자' },
  { pillar: '혁신경제', status: '신규', name: '동남권 공유대학 운영', budget: '45억 원 (신규)', desc: '거점국립대(부산대) 지원 및 동남권 지역자율 R&D 협업 추진' },
  { pillar: '혁신경제', status: '신규', name: '청년 월세플러스 & 첫경력 보장', budget: '월세 25억 / 첫경력 261억', desc: '중위소득 100~120% 무주택 청년 월 20만 원 지원 및 1,000명 1년 일경험' },
  { pillar: '균형성장', status: '마무리', name: '중앙대로 확장공사', budget: '558억 원 (\'27.6 준공)', desc: 'L=3.3km, B=35→50m 확장 마무리 및 수정산터널 \'27.4 통행료 무료화' },
  { pillar: '균형성장', status: '신규', name: '시민 기후보험 가입 지원', budget: '8억 원 (신규)', desc: '온열·한랭·감염병 진단비 10만 원, 사망위로금 300만 원 등 전 시민 보장' },
  { pillar: '균형성장', status: '확대', name: '부산형 대중교통 통합패스', budget: '동백 200억 + K-패스 555억', desc: '이원화 운영 중인 동백패스·K-패스를 \'27년 5월부터 통합패스로 일원화' },
  { pillar: '균형성장', status: '마무리', name: '사상숲체험 교육관 조성', budget: '33억 원 (\'27 하반기 준공)', desc: '도심형 거점 숲체험 교육시설 마무리 및 자연재해위험지 16곳 정비' },
  { pillar: '시민행복', status: '신규', name: '혼인지원금 & 아이맞이 지원금', budget: '혼인 118억 / 출산 330억', desc: '가구당 혼인지원금 100만 원, 첫째 1,000만~셋째 이후 1,500만 원 지급' },
  { pillar: '시민행복', status: '신규', name: '아동기본수당 & 영아반 비율 개선', budget: '아동수당 133억 / 보육 341억', desc: '월 20만 원 아동기본수당 신설, 0세반 1:2·1세반 1:4 보육환경 개선' },
  { pillar: '시민행복', status: '확대', name: '기초연금 인상 및 통합돌봄 확대', budget: '기초연금 2조 3,931억', desc: '기초연금 38만 원 인상, 부산형 통합돌봄 2만 명 확대, 우선드림긴급복지 신설' },
  { pillar: '시민행복', status: '신규', name: '계약형 지역필수의사제 & 어린이병원', budget: '필수의사 13억 / 병원 100억', desc: '필수진료과 전문의 26명 지원, 부산 어린이병원 착공 및 해돋이 어린이병원 운영' }
];

// 1. Budget Table & Bars
let activeBudgetTab = 'total';

function renderBudget() {
  const data = BUDGET_DATA[activeBudgetTab];
  const tbody = document.getElementById('budgetTableBody');
  const bars = document.getElementById('budgetBars');
  const chartTitle = document.getElementById('chartTitle');

  chartTitle.textContent = data.title;
  tbody.innerHTML = data.rows.map(r => {
    const deltaClass = r.delta.startsWith('+') ? 'delta-pos' : 'delta-neg';
    return `
      <tr class="${r.isTotal ? 'row-total' : ''}">
        <td>${r.label}</td>
        <td>${r.y27}</td>
        <td>${r.share}</td>
        <td>${r.y26}</td>
        <td class="${deltaClass}">${r.delta}</td>
        <td class="${deltaClass}">${r.rate}</td>
      </tr>
    `;
  }).join('');

  const barRows = data.rows.filter(r => !r.isTotal);
  const maxVal = Math.max(...barRows.flatMap(r => [r.v27, r.v26]));

  bars.innerHTML = barRows.map(r => {
    const w27 = Math.max(4, (r.v27 / maxVal) * 100).toFixed(1);
    const w26 = Math.max(4, (r.v26 / maxVal) * 100).toFixed(1);
    return `
      <div class="bar-row">
        <div class="bar-row-head">
          <span>${r.label}</span>
          <span>${r.y27} (${r.rate})</span>
        </div>
        <div class="bar-track" title="2027년도(안): ${r.y27}">
          <div class="bar-fill-27" style="width: ${w27}%"></div>
        </div>
        <div class="bar-track" title="2026년도 당초: ${r.y26}">
          <div class="bar-fill-26" style="width: ${w26}%"></div>
        </div>
      </div>
    `;
  }).join('');
}

document.querySelectorAll('[data-budget-tab]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-budget-tab]').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    activeBudgetTab = btn.dataset.budgetTab;
    renderBudget();
  });
});

// 2. 4 Core Pillars
let activePillarId = PILLARS[0].id;

function renderPillars() {
  const selector = document.getElementById('pillarSelector');
  selector.innerHTML = PILLARS.map(p => `
    <button class="pillar-card ${p.id === activePillarId ? 'active' : ''}" data-pillar-id="${p.id}" role="tab" aria-selected="${p.id === activePillarId}">
      <div class="pillar-num">${p.num}</div>
      <div class="pillar-name">${p.name}</div>
      <div class="pillar-budget">${p.budget27}</div>
      <div class="pillar-growth">전년 ${p.budget26} 대비 ${p.growth}</div>
    </button>
  `).join('');

  selector.querySelectorAll('[data-pillar-id]').forEach(card => {
    card.addEventListener('click', () => {
      activePillarId = card.dataset.pillarId;
      renderPillars();
    });
  });

  const current = PILLARS.find(p => p.id === activePillarId);
  document.getElementById('pillarAside').innerHTML = `
    <div>
      <div class="section-kicker" style="color: var(--accent-coral);">${current.num}</div>
      <h3>${current.name}</h3>
      <p style="font-size: 0.92rem; color: rgba(255,254,255,0.85); margin: 0;">${current.summary}</p>
    </div>
    <div class="pillar-aside-stat">
      <div style="font-size: 0.82rem; color: rgba(255,254,255,0.7);">2027년 투자 규모</div>
      <div class="big">${current.budget27}</div>
      <div style="font-size: 0.88rem; margin-top: 0.25rem;">전년(${current.budget26}) 대비 <strong>${current.growth}</strong></div>
    </div>
  `;

  document.getElementById('pillarSubList').innerHTML = current.subs.map(sub => `
    <div class="sub-card">
      <div class="sub-card-head">
        <h4 class="sub-card-title">${sub.title}</h4>
        <span class="sub-card-budget">${sub.budget}</span>
      </div>
      <ul>
        ${sub.bullets.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>
  `).join('');
}

// 3. Policy Explorer
let filterPillar = 'all';
let filterStatus = 'all';
let searchQuery = '';

function renderPolicies() {
  const grid = document.getElementById('policyCardsGrid');
  const q = searchQuery.trim().toLowerCase();
  const filtered = POLICIES.filter(p => {
    if (filterPillar !== 'all' && p.pillar !== filterPillar) return false;
    if (filterStatus !== 'all' && p.status !== filterStatus) return false;
    if (q && !(`${p.name} ${p.desc} ${p.pillar} ${p.budget}`.toLowerCase().includes(q))) return false;
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column: 1 / -1; padding: 2rem; text-align: center; background: var(--surface-blush); border: 1px solid var(--border-neutral);">조건에 해당하는 사업이 없습니다.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const badgeCls = p.status === '신규' ? 'badge-new' : (p.status === '확대' ? 'badge-expand' : 'badge-finish');
    return `
      <article class="policy-card">
        <div>
          <div class="policy-card-top">
            <span class="badge ${badgeCls}">${p.status}</span>
            <span class="policy-pillar-tag">${p.pillar}</span>
          </div>
          <h3 class="policy-title" style="margin-top: 0.6rem;">${p.name}</h3>
          <p class="policy-desc" style="margin-top: 0.45rem;">${p.desc}</p>
        </div>
        <div class="policy-budget-line">${p.budget}</div>
      </article>
    `;
  }).join('');
}

document.querySelectorAll('#pillarFilterPills .pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#pillarFilterPills .pill-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterPillar = btn.dataset.pillar;
    renderPolicies();
  });
});

document.querySelectorAll('#statusFilterPills .pill-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#statusFilterPills .pill-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterStatus = btn.dataset.status;
    renderPolicies();
  });
});

document.getElementById('policySearch').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderPolicies();
});

// 4. Video Controls
const videoEl = document.getElementById('motionVideo');
document.getElementById('togglePlayBtn').addEventListener('click', () => {
  if (videoEl.paused) {
    videoEl.play();
  } else {
    videoEl.pause();
  }
});

document.getElementById('heroPlayBtn').addEventListener('click', () => {
  setTimeout(() => {
    videoEl.play().catch(() => {});
  }, 350);
});

// Initial Render
renderBudget();
renderPillars();
renderPolicies();
