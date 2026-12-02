/* 초등 영어 4 · Lesson 1 "How Are You?" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L1',
  title: 'Lesson 1 · How Are You?',
  noPortal: true, // 다음 단원(Lesson 2)이 생기면 이 줄을 지워요 (교문에 다음 단원 포탈이 열려요)
  // 기분 말하기 (교과서 10·14·16쪽)
  feelings: [
    { id: 'great',    say: "I'm great.", ko: '아주 좋아요',   emoji: '😄' },
    { id: 'good',     say: "I'm good.",  ko: '좋아요',       emoji: '🙂' },
    { id: 'not bad',  say: 'Not bad.',   ko: '나쁘지 않아요', emoji: '😐' },
    { id: 'not good', say: 'Not good.',  ko: '별로예요',     emoji: '😟' }
  ],
  // 때에 맞는 인사 (교과서 9·12·14쪽)
  greetings: [
    { id: 'morning',   en: 'Good morning.',   ko: '아침 인사' },
    { id: 'afternoon', en: 'Good afternoon.', ko: '오후 인사' },
    { id: 'evening',   en: 'Good evening.',   ko: '저녁 인사' },
    { id: 'night',     en: 'Good night.',     ko: '자기 전 인사' }
  ],
  // 미션 1: Look and Think (듣기 대본 Scene 1~4)
  scenes: [
    ['Navi', 'Hi, Dan. How are you?', '안녕, 댄. 어떻게 지내니?'],
    ['Dan', "I'm fine. How about you?", '나는 잘 지내. 너는 어때?'],
    ['Navi', "I'm good, thanks.", '나는 잘 지내, 고마워.'],
    ['Navi', 'Hi, Suho. How are you?', '안녕, 수호야. 어떻게 지내니?'],
    ['Suho', 'Not so good.', '별로야.'],
    ['Dan', 'Look!', '봐!'],
    ['Suho', 'Oh! Come here. Thank you.', '아! 이리로 와. 고마워.'],
    ['Kaya', 'Suho. How are you?', '수호야. 어떻게 지내니?'],
    ['Suho', "I'm great.", '나는 아주 잘 지내.']
  ],
  // 미션 4: 문장 블록
  sentences: [
    { en: 'How are you?', ko: '어떻게 지내니?' },
    { en: "I'm great.", ko: '나는 아주 잘 지내.' },
    { en: 'Good afternoon.', ko: '안녕하세요. (오후 인사)' },
    { en: 'Not so good.', ko: '별로야.' }
  ],
  // 보너스: Sounds d·t (교과서 15쪽, 지도서 추가 단어 duck·tent)
  th: ['doll', 'dog', 'duck', 'tall', 'tiger', 'tent']
};
