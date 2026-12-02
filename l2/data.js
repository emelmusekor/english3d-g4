/* 초등 영어 4 · Lesson 2 "This Is Kaya" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L2',
  title: 'Lesson 2 · This Is Kaya',
  snd: 'c·g',
  // 소개할 사람 (교과서 19·24·27쪽)
  people: [
    { id: 'friend',  en: 'This is my friend.',  ko: '친구',     emoji: '🧑‍🤝‍🧑' },
    { id: 'teacher', en: 'This is my teacher.', ko: '선생님',   emoji: '🧑‍🏫' },
    { id: 'grandpa', en: 'This is my grandpa.', ko: '할아버지', emoji: '👴' },
    { id: 'grandma', en: 'This is my grandma.', ko: '할머니',   emoji: '👵' }
  ],
  // 미션 1: Look and Think (듣기 대본 Scene 1~3)
  scenes: [
    ['Navi', 'Hello, Suho. How are you?', '안녕, 수호야. 어떻게 지내니?'],
    ['Suho', "I'm fine, thanks.", '나는 잘 지내, 고마워.'],
    ['Navi', 'Mom, this is my friend, Kaya. This is my friend, Suho. Kaya, Suho, this is my mom.', '엄마, 이쪽은 제 친구 카야예요. 이쪽은 제 친구 수호예요. 카야야, 수호야, 이분은 우리 엄마야.'],
    ['Mom', "Oh! What's this?", '아! 이것은 무엇이니?'],
    ['Kaya', 'This is my friend, Ti.', '이쪽은 제 친구 티예요.'],
    ['Ti', 'This picture is cool. Who is he?', '이 사진은 멋지구나. 그분은 누구니?'],
    ['Navi', "He's my teacher.", '그는 우리 선생님이야.']
  ],
  // 미션 4: 문장 블록
  sentences: [
    { en: 'This is my grandpa.', ko: '이분은 우리 할아버지세요.' },
    { en: 'Nice to meet you.', ko: '만나서 반가워요.' },
    { en: 'Nice to meet you, too.', ko: '저도 만나서 반가워요.' },
    { en: 'This is my teacher.', ko: '이분은 우리 선생님이세요.' }
  ],
  blockExtra: ['friend.', 'grandma.', 'Hello,', 'Thank', 'you.', 'He', 'is'],
  // 미션 6: 소개 열차 카드 (교과서 26쪽 Show and Tell)
  card: {
    title: '🚂 Show and Tell · 나의 소개 열차',
    name: '소개 열차',
    rows: [
      { label: '🚃 첫째 칸', key: '1', opts: null },
      { label: '🚃 둘째 칸', key: '2', opts: null },
      { label: '🚃 셋째 칸', key: '3', opts: null }
    ],
    checks: ['자신 있게 소개했나요?', '알맞은 낱말(friend·teacher·grandpa·grandma)을 골랐나요?', '친구의 발표를 존중하며 들었나요?']
  },
  // 보너스: Sounds c·g (교과서 25쪽, 추가 단어 cat·goat)
  th: ['car', 'carrot', 'cat', 'girl', 'guitar', 'goat']
};
window.LESSON.card.rows.forEach(r => { r.opts = window.LESSON.people; });
