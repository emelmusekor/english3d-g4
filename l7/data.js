/* 초등 영어 4 · Lesson 7 "It's Friday" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L7',
  title: "Lesson 7 · It's Friday",
  // 요일 (교과서 73·76쪽 Chant)
  days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  // 미션 6 주말 계획표 (교과서 78쪽)
  opts: [
    { id: 'cooking',   say: 'I have cooking class.',   ko: '요리 수업이 있어요',     emoji: '🍳' },
    { id: 'music',     say: 'I have music class.',     ko: '음악 수업이 있어요',     emoji: '🎵' },
    { id: 'soccer',    say: 'I have soccer class.',    ko: '축구 수업이 있어요',     emoji: '⚽' },
    { id: 'badminton', say: 'I have badminton class.', ko: '배드민턴 수업이 있어요', emoji: '🏸' },
    { id: 'book',      say: 'I can read a book.',      ko: '책을 읽을 수 있어요',    emoji: '📖' }
  ],
  card: { keys: ["It's Friday.", "It's Saturday.", "It's Sunday."], title: '주말 계획표' },
  // 미션 4: 문장 블록
  sentences: [
    { en: 'What day is it today?', ko: '오늘이 무슨 요일이니?' },
    { en: "It's Sunday.", ko: '오늘은 일요일이야.' },
    { en: 'I have music class.', ko: '나는 음악 수업이 있어.' },
    { en: 'Do you have soccer class today?', ko: '너는 오늘 축구 수업이 있니?' }
  ],
  // 보너스: Sounds -un·-ed (교과서 77쪽, 지도서 추가 단어 fun·sled)
  keys: ['un', 'ed'],
  th: ['run', 'sun', 'fun', 'bed', 'red', 'sled']
};
