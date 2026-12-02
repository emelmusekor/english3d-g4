/* 초등 영어 4 · Lesson 4 "Is This Your Bag?" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L4',
  title: 'Lesson 4 · Is This Your Bag?',
  snd: 'l·r',
  // 물건과 색 (교과서 41·44·46쪽)
  things: ['bag', 'shoe', 'cap', 'jacket'],
  colors: [
    { id: 'blue',   ko: '파란색', emoji: '🔵' },
    { id: 'red',    ko: '빨간색', emoji: '🔴' },
    { id: 'yellow', ko: '노란색', emoji: '🟡' },
    { id: 'green',  ko: '초록색', emoji: '🟢' }
  ],
  // 미션 1: Look and Think (듣기 대본 Scene 1~2)
  scenes: [
    ['Kaya', "It's 4 o'clock! Bye.", '4시야! 잘 있어.'],
    ['Ti', 'Is this your bag?', '이것이 네 가방이니?'],
    ['Kaya', "No, it isn't.", '아니, 내 가방이 아니야.'],
    ['Ti', 'Is this your bag?', '이것이 네 가방이니?'],
    ['Kaya', 'Yes, it is. Thank you.', '응, 내 가방이야. 고마워.'],
    ['Bruno', "Oh! It's windy.", '아! 바람이 많이 불어.'],
    ['Hana', 'Are you okay?', '너 괜찮니?'],
    ['Bruno', "No, I'm not.", '아니, 괜찮지 않아.'],
    ['Hana', 'Is this your jacket?', '이것이 네 재킷이니?'],
    ['Bruno', 'Yes, it is. Thank you.', '응, 내 재킷이야. 고마워.']
  ],
  // 미션 4: 문장 블록
  sentences: [
    { en: 'Is this your bag?', ko: '이것이 네 가방이니?' },
    { en: "No, it isn't.", ko: '아니, 내 것이 아니야.' },
    { en: 'My bag is yellow.', ko: '내 가방은 노란색이야.' },
    { en: 'My cap is blue.', ko: '내 모자는 파란색이야.' }
  ],
  blockExtra: ['shoe?', 'jacket.', 'Yes,', 'it', 'is.', 'red.', 'cap?'],
  // 미션 6: 멋진 내 물건 카드 (교과서 46쪽 Show and Tell)
  card: {
    title: '🌟 Show and Tell · 이렇게 멋진 내 물건',
    name: '멋진 물건 카드',
    rows: [
      { label: '🧢 My cap', key: 'cap', opts: null },
      { label: '👟 My shoe', key: 'shoe', opts: null },
      { label: '👜 My bag', key: 'bag', opts: null }
    ],
    checks: ['자신 있게 발표했나요?', '물건과 색깔을 알맞게 말했나요?', '친구의 발표를 존중하며 들었나요?']
  },
  // 보너스: Sounds l·r (교과서 45쪽, 추가 단어 lamp·rabbit)
  th: ['lemon', 'lion', 'lamp', 'ruler', 'read', 'rabbit']
};
(function () {
  var L = window.LESSON, items = ['cap', 'shoe', 'bag'];
  L.card.rows.forEach(function (r, i) { r.opts = L.colors.map(function (c) { return { en: 'My ' + items[i] + ' is ' + c.id + '.', ko: c.ko, emoji: c.emoji }; }); });
})();
