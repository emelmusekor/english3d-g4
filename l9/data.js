/* 초등 영어 4 · Lesson 9 "What Are You Doing?" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L9',
  title: 'Lesson 9 · What Are You Doing?',
  // 미션 6 재활용 인형 발표 (교과서 98쪽)
  opts: [
    { id: 'cooking', say: "He's cooking.",             ko: '그는 요리하고 있어요',   emoji: '👨‍🍳' },
    { id: 'dancing', say: "She's dancing.",            ko: '그녀는 춤추고 있어요',   emoji: '💃' },
    { id: 'tv',      say: "He's watching TV.",         ko: '그는 TV를 보고 있어요',  emoji: '📺' },
    { id: 'reading', say: "She's reading a book.",     ko: '그녀는 책을 읽고 있어요', emoji: '📖' },
    { id: 'soccer',  say: "He's playing soccer.",      ko: '그는 축구를 하고 있어요', emoji: '⚽' },
    { id: 'drawing', say: "She's drawing a picture.",  ko: '그녀는 그림을 그리고 있어요', emoji: '🎨' }
  ],
  card: { keys: ['Doll 1', 'Doll 2', 'Doll 3'], title: '인형 발표 카드', plain: true },
  // 미션 4: 문장 블록
  sentences: [
    { en: 'What are you doing?', ko: '너는 무엇을 하고 있니?' },
    { en: "I'm drawing a picture.", ko: '나는 그림을 그리고 있어.' },
    { en: "He's watching TV.", ko: '그는 TV를 보고 있어.' },
    { en: "She's riding a bike.", ko: '그녀는 자전거를 타고 있어.' }
  ],
  // 보너스: Sounds bl·cl (교과서 97쪽, 지도서 추가 단어 blouse·clap)
  keys: ['bl', 'cl'],
  th: ['black', 'blue', 'blouse', 'cloud', 'clock', 'clap']
};
