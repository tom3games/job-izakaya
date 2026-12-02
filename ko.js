// 韓国語（2026-12-02）。日本語の文から訳す。店長・客はため口、説明は한다체。
;(function () {
  const D = window.IZ_DATA
  const DR = { beer: ['생맥', '생맥주'], hb: ['하이볼', '하이볼'], oolong: ['우롱차', '우롱차'], lemon: ['레몬 사워', '레몬 사워'], oolonghi: ['우롱 하이', '우롱 하이'], grape: ['자몽 사워', '자몽 사워'], lemonhi: ['레몬 하이', '레몬 하이'], cola: ['콜라', '콜라'] }
  for (const d of D.DRINKS) { d.ko = DR[d.id][0]; d.koL = DR[d.id][1] }
  D.T.ko = {
    badge: '하루만 직업 체험 #1', logo: '이자카야 <b>홀</b>', start: '출근한다', how: '게임 방법', back: '돌아가기',
    bossName: '점장', lead: '좋은 아침~ 오늘도 외발자전거야. 계속 페달만 밟으면 뒤로 자빠진다.',
    howT: '게임 방법',
    how1: '<b>부른 자리</b> 앞의 <b>빛나는 바닥</b>에서 멈추면 주문을 말해 준다. <b>금방 사라지니까</b> 외워 두자',
    how2: '카운터에서 <b>외운 주문 그대로</b> 쟁반에 담는다. 많이 나를수록 많이 번다',
    how3: '외발자전거는 <b>계속 밟으면 뒤로 기운다</b>. 가끔 멈춰서 중심을 잡자. <b>자는 손님·물수건은 점프</b>',
    tutGo: '‘앞으로’를 누르는 동안만 간다', tutGoPC: '↑ 키로 페달', tutStop: '빛나는 바닥에서 멈춰 주문을 듣는다', tutMem: '외워!',
    tutBack: '카운터로 돌아가기', tutPick: '외운 주문을 쟁반에', tutCarry: '흘리지 말고 나르자. 자는 손님은 점프',
    tutTurn: '유턴!', tutTurnPC: '← → 키로 유턴', tutLean: '뒤로 넘어간다! 손가락을 한 번 떼',
    jump: '점프', clear: '다시', go: '나르기', counterT: '쟁반에 올리기', pedal: '앞으로', brake: '뒤로', turn: '유턴',
    behind: '뒤로', tilt: ['어어어', '뒤로 넘어간다!', '안 돼 안 돼'],
    call: ['저기요!', '저기요!', '여기요~', '총각~!', '이봐요!'],
    callAngry: ['아직이야?', '어이!', '주문 아직이야!?', '저기요 했잖아요!'],
    leave: '그만 갈래', orderHead: '음…', reAsk: '아까 말했잖아!', notOurs: '그거 우리 거 아냐', notYet: '아직 다 안 왔어',
    wrong: '시킨 적 없어!', short: '모자라!', ok: '고마워!', spilled: '줄지 않았어?', kanpai: '건배~!',
    fall: '와장창', spill: '쏟았다', jumpS: '영차', bump: '아야',
    drunkUp: '화장실 어디야~', drunkUp2: '2차 가자~', drunkUp3: '안아 줄게~', drunkSleep: '드르렁',
    bossStart: '오늘도 외발자전거야', bossBusy: ['돌려 돌려!', '3번 손님 부르셔!', '웃어, 웃어'], bossFall: ['아이고', '그거 월급에서 깐다', '잔 몇 개째야?'],
    bossWrong: '제대로 들었어?', bossEnd: '마감이야~!', bossLeft: '손님 가 버렸어…',
    yorokonde: '네, 기꺼이!',
    tableN: '{N}번',
    job: '이자카야 홀', perCup: '잔 수당', perCupN: '{N}잔',
    dWrong: '주문 실수', dWrongN: '{N}잔', dSpill: '쏟은 양', dSpillN: '{N}잔 분', dBroken: '깨뜨린 잔', dBrokenN: '{N}개', dFall: '외발자전거 넘어짐', dFallN: '{N}회', dLeft: '돌아간 손님', dLeftN: '{N}팀',
    again: '한 번 더', toTitle: '타이틀', save: '명세서 저장', xPost: '게시',
    more: '다른 바보 게임도 하기', moreS: '다른 바보 게임', moreT: '다른 바보 게임', close: '닫기',
    share: '이자카야에서 하루만 알바했다. 오늘의 실수령액 ¥{Y}. {C} #OneDayJob #tom3games',
    footer: 'tom3games.github.io/job-izakaya',
    tray: '{N}잔',
  }
  const RK = [['해고', '잔값이 네 몸값보다 비싸게 먹혔네. 내일부터 오지 마.'], ['연수\n필요', '외발자전거는 뭐 됐고. 주문은 좀 외워.'], ['또\n와', '잘 돌려 줬어. 다음 주도 근무 넣어 둘게.'], ['정직원\n후보', '그 외발자전거 솜씨, 우리 가게 간판으로 삼고 싶다.']]
  D.RANKS.forEach((r, i) => { r.st.ko = RK[i][0]; r.cmt.ko = RK[i][1] })
  const OT = [['밀실 방귀 선수권', '엘리베이터에서 들키지 않고 방귀'], ['봉지 담기 장인', '달걀은 위에, 두부는 수평으로. 계산대 옆 봉지 담기'], ['하루만 직업 체험 교통 유도', '깃발 하나로 차와 사람을 정리해라'], ['방귀 마피아', '고타쓰에서 몰래 방귀']]
  D.others.forEach((g, i) => { g.ko = OT[i][0]; g.de_ko = OT[i][1] })
})()
