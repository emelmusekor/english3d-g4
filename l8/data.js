/* 초등 영어 4 · Lesson 8 "What Time Is It?" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L8',
  title: 'Lesson 8 · What Time Is It?',
  // 미션 6 하루 일과표 (교과서 86·88쪽)
  opts: [
    { id: 'breakfast', say: "It's 7:10. It's time for breakfast.", ko: '7시 10분, 아침 먹을 시간', emoji: '🍳' },
    { id: 'school',    say: "It's 8:20. It's time for school.",    ko: '8시 20분, 학교 갈 시간',   emoji: '🏫' },
    { id: 'lunch',     say: "It's 12:30. It's time for lunch.",    ko: '12시 30분, 점심 먹을 시간', emoji: '🍱' },
    { id: 'dinner',    say: "It's 6:40. It's time for dinner.",    ko: '6시 40분, 저녁 먹을 시간', emoji: '🍽️' },
    { id: 'bed',       say: "It's 9:30. It's time for bed.",       ko: '9시 30분, 잘 시간',       emoji: '🛏️' },
    { id: 'owl',       say: "It's 11 o'clock. It's time for breakfast.", ko: '11시, 아침 먹을 시간 (이상한 나라!)', emoji: '🦉' }
  ],
  card: { keys: ['아침', '낮', '밤'], title: '하루 일과표', plain: true },
  // 미션 4: 문장 블록
  sentences: [
    { en: 'What time is it?', ko: '몇 시니?' },
    { en: "It's seven o'clock.", ko: '7시야.' },
    { en: "It's time for breakfast.", ko: '아침 먹을 시간이야.' },
    { en: "It's time for school.", ko: '학교 갈 시간이야.' }
  ],
  // 보너스: Sounds -ad·-ig (교과서 87쪽, 지도서 추가 단어 dad·wig)
  keys: ['ad', 'ig'],
  th: ['bad', 'sad', 'dad', 'pig', 'big', 'wig']
};
