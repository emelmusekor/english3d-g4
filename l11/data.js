/* 초등 영어 4 · Lesson 11 "How Much Is It?" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L11',
  title: 'Lesson 11 · How Much Is It?',
  // 미션 6 우리 가게 (교과서 116~118쪽)
  opts: [
    { id: 'hat',     say: "I want this hat. It's six thousand won.",      ko: '이 모자를 원해요. 육천 원이에요.',     emoji: '🧢' },
    { id: 'fan',     say: "I want this fan. It's seven hundred won.",     ko: '이 부채를 원해요. 칠백 원이에요.',     emoji: '🪭' },
    { id: 'hairpin', say: "I want this hairpin. It's two thousand won.",  ko: '이 머리핀을 원해요. 이천 원이에요.',   emoji: '🎀' },
    { id: 'bag',     say: "I want this bag. It's five hundred won.",      ko: '이 가방을 원해요. 오백 원이에요.',     emoji: '👜' },
    { id: 'watch',   say: "I want this watch. It's nine thousand won.",   ko: '이 손목시계를 원해요. 구천 원이에요.', emoji: '⌚' },
    { id: 'sweater', say: "I want this sweater. It's four thousand won.", ko: '이 스웨터를 원해요. 사천 원이에요.',   emoji: '🧥' }
  ],
  card: { keys: ['1번 칸', '2번 칸', '3번 칸'], title: '우리 가게', plain: true },
  // 미션 4: 문장 블록
  sentences: [
    { en: 'How much is it?', ko: '얼마예요?' },
    { en: "It's five hundred won.", ko: '오백 원이에요.' },
    { en: 'I want this hat.', ko: '저는 이 모자를 원해요.' },
    { en: "It's six thousand won.", ko: '육천 원이에요.' }
  ],
  // 보너스: Sounds th·wh (교과서 119쪽, 지도서 추가 단어 teeth·bath·wheel)
  keys: ['th', 'wh'],
  th: ['three', 'teeth', 'bath', 'white', 'what', 'wheel']
};
