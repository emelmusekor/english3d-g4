/* 초등 영어 4 · Lesson 3 "Are You Okay?" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L3',
  title: 'Lesson 3 · Are You Okay?',
  snd: 'b·v',
  // 마음 말하기 (교과서 34·36쪽)
  feelings: [
    { id: 'happy',  en: "I'm happy.",  ko: '행복한',   emoji: '😄' },
    { id: 'sad',    en: "I'm sad.",    ko: '슬픈',     emoji: '😢' },
    { id: 'angry',  en: "I'm angry.",  ko: '화난',     emoji: '😠' },
    { id: 'hungry', en: "I'm hungry.", ko: '배고픈',   emoji: '🤤' }
  ],
  // 미션 1: Look and Think (듣기 대본 Scene 1~4)
  scenes: [
    ['Suho', 'Hana, are you okay?', '하나야, 너 괜찮니?'],
    ['Hana', "No, I'm not. I can't dance.", '아니, 괜찮지 않아. 나는 춤을 출 수 없어.'],
    ['Hana', 'Wow! Now, I can dance.', '와! 이제, 나는 춤을 출 수 있어.'],
    ['Suho', 'Are you angry?', '너 화가 나니?'],
    ['Ruby', 'Yes, I am.', '응, 나는 화가 나.'],
    ['Ti', "Don't worry. I can help you. Look!", '걱정하지 마. 내가 너를 도울 수 있어. 봐!'],
    ['Ti', 'Are you sad?', '너 슬프니?'],
    ['Kaya', "Yes, I am. I can't play.", '응, 나는 슬퍼. 나는 연주할 수 없어.'],
    ['Suho', 'Great! Are you happy?', '굉장해! 너 행복하니?'],
    ['Kaya', "Yes, I am. I'm great, thanks.", '응, 나는 행복해. 좋아, 고마워.']
  ],
  // 미션 4: 문장 블록
  sentences: [
    { en: 'Are you happy?', ko: '너 행복하니?' },
    { en: 'Yes, I am.', ko: '응, 나는 그래.' },
    { en: "No, I'm not.", ko: '아니, 나는 그렇지 않아.' },
    { en: "I'm sad.", ko: '나는 슬퍼.' }
  ],
  blockExtra: ['okay?', 'angry.', 'hungry.', 'happy.', 'sad?', 'Are', 'you'],
  // 미션 6: 이모티콘 카드 (교과서 36쪽 Show and Tell)
  card: {
    title: '😄 Show and Tell · 나의 이모티콘',
    name: '이모티콘 카드',
    rows: [
      { label: '1번 이모티콘', key: '1', opts: null },
      { label: '2번 이모티콘', key: '2', opts: null },
      { label: '3번 이모티콘', key: '3', opts: null }
    ],
    checks: ['자신 있게 발표했나요?', '표정에 알맞은 낱말(happy·sad·angry·hungry)을 골랐나요?', '친구의 발표를 존중하며 들었나요?']
  },
  // 보너스: Sounds b·v (교과서 35쪽, 추가 단어 bus·vase)
  th: ['bird', 'book', 'bus', 'voice', 'violin', 'vase']
};
window.LESSON.card.rows.forEach(r => { r.opts = window.LESSON.feelings; });
