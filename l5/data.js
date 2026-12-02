/* 초등 영어 4 · Lesson 5 "Where Is My Watch?" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L5',
  title: 'Lesson 5 · Where Is My Watch?',
  snd: 'f·p',
  places: [
    { id: 'on the desk', ko: '책상 위에', emoji: '⬆️' },
    { id: 'under the chair', ko: '의자 아래에', emoji: '⬇️' },
    { id: 'in the box', ko: '상자 안에', emoji: '📦' },
    { id: 'on the bed', ko: '침대 위에', emoji: '🛏️' }
  ],
  scenes: [
    ['Kaya', 'Can you dance?', '너는 춤을 출 수 있니?'],
    ['Hana', 'Yes, I can. I can dance!', '응, 출 수 있어. 나는 춤을 출 수 있어!'],
    ['Kaya', 'Where is my cap?', '내 모자는 어디에 있지?'],
    ['Hana', "It's in the box.", '그것은 상자 안에 있어.'],
    ['Kaya', 'Thank you.', '고마워.'],
    ['Hana', 'Where is my watch?', '내 손목시계는 어디에 있지?'],
    ['Ti', "It's on the desk. Is this your watch?", '그것은 책상 위에 있어. 이것이 네 손목시계니?'],
    ['Hana', "No, it isn't. My watch is blue.", '아니, 내 손목시계가 아니야. 내 손목시계는 파란색이야.'],
    ['Ti', "It's under the bed.", '그것은 침대 아래에 있어.'],
    ['Kaya', 'Where is my ruler?', '내 자는 어디에 있지?'],
    ['Hana', "It's in the bag.", '그것은 가방 안에 있어.']
  ],
  sentences: [
    { en: 'Where is my watch?', ko: '내 손목시계는 어디에 있지?' },
    { en: "It's on the desk.", ko: '그것은 책상 위에 있어.' },
    { en: "It's under the chair.", ko: '그것은 의자 아래에 있어.' },
    { en: "It's in the box.", ko: '그것은 상자 안에 있어.' }
  ],
  blockExtra: ['bed.', 'bag.', 'Where', 'on', 'under', 'your', 'book?'],
  card: {
    title: '🌟 Show and Tell · 모두 제자리! 내 방 정리',
    name: '방 정리 카드',
    rows: [
      { label: '⚽ My ball', key: 'ball', opts: null },
      { label: '🧢 My cap', key: 'cap', opts: null },
      { label: '🎒 My bag', key: 'bag', opts: null }
    ],
    checks: ['자신 있게 발표했나요?', '물건과 위치를 알맞게 말했나요?', '친구의 발표를 존중하며 들었나요?']
  },
  th: ['fat', 'fish', 'fan', 'pink', 'puppy', 'pig']
};
(function () {
  var L = window.LESSON;
  L.card.rows.forEach(function (r) { r.opts = L.places.map(function (p) { return { en: "It's " + p.id + '.', ko: p.ko, emoji: p.emoji }; }); });
})();
