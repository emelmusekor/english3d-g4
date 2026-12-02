/* 초등 영어 4 · Lesson 12 "I'm a Pilot" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L12',
  title: "Lesson 12 · I'm a Pilot",
  // 미션 6 나의 꿈 직업 (교과서 128쪽)
  opts: [
    { id: 'singer',    say: "I'm a singer.",    ko: '나는 가수예요.',     emoji: '🎤' },
    { id: 'farmer',    say: "I'm a farmer.",    ko: '나는 농부예요.',     emoji: '🌽' },
    { id: 'pilot',     say: "I'm a pilot.",     ko: '나는 조종사예요.',   emoji: '🛩️' },
    { id: 'cook',      say: "I'm a cook.",      ko: '나는 요리사예요.',   emoji: '🍳' },
    { id: 'scientist', say: "I'm a scientist.", ko: '나는 과학자예요.',   emoji: '🔬' },
    { id: 'doctor',    say: "I'm a doctor.",    ko: '나는 의사예요.',     emoji: '🩺' }
  ],
  card: { keys: ['1번 칸', '2번 칸', '3번 칸'], title: '나의 꿈 직업', plain: true },
  // 미션 4: 문장 블록
  sentences: [
    { en: 'What do you do?', ko: '너는 무슨 일을 하니?' },
    { en: "I'm a doctor.", ko: '나는 의사예요.' },
    { en: "He's a pilot.", ko: '그는 조종사예요.' },
    { en: "She's a cook.", ko: '그녀는 요리사예요.' }
  ],
  // 보너스: Sounds sk·sw (교과서 127쪽, 지도서 추가 단어 skate·swan)
  keys: ['sk', 'sw'],
  th: ['skirt', 'sky', 'skate', 'swim', 'sweater', 'swan']
};
