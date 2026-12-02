/* 초등 영어 4 · Lesson 6 "Let's Play Soccer" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L6',
  title: "Lesson 6 · Let's Play Soccer",
  snd: 's·z',
  thCh: { quiz: 'z' },
  sports: [
    { id: 'soccer', ko: '축구', emoji: '⚽' },
    { id: 'basketball', ko: '농구', emoji: '🏀' },
    { id: 'baseball', ko: '야구', emoji: '⚾' },
    { id: 'badminton', ko: '배드민턴', emoji: '🏸' }
  ],
  scenes: [
    ['Bruno', "Hi, Hana. Let's ride a bike.", '안녕, 하나야. 자전거를 타자.'],
    ['Hana', "Sorry, I can't. I can't ride a bike. Can you play soccer?", '미안해, 나는 탈 수 없어. 너는 축구를 할 수 있니?'],
    ['Bruno', 'Yes, I can! I can play soccer.', '응, 할 수 있어! 나는 축구를 할 수 있어.'],
    ['Hana', "Oh, good. Let's play soccer.", '아, 좋아. 축구를 하자.'],
    ['Bruno', 'Sounds good.', '좋아.'],
    ['Bruno', "Kaya, let's play soccer.", '카야, 축구를 하자.'],
    ['Kaya', "Sorry, I can't.", '미안해, 나는 할 수 없어.'],
    ['Bruno', 'Oh, no.', '아, 이런.']
  ],
  sentences: [
    { en: "Let's play soccer.", ko: '축구를 하자.' },
    { en: 'Sounds good!', ko: '좋아!' },
    { en: "Sorry, I can't.", ko: '미안해, 나는 할 수 없어.' },
    { en: "Let's play badminton.", ko: '배드민턴을 치자.' }
  ],
  blockExtra: ['basketball.', 'Sure.', 'ride', 'a', 'bike.', "I'm", 'tired.'],
  card: {
    title: '🌟 Show and Tell · 모여라 친구들! 운동 동아리 포스터',
    name: '동아리 포스터 카드',
    rows: [
      { label: '📣 우리 동아리', key: 'club', opts: null },
      { label: '😊 좋다고 대답할 때', key: 'yes', opts: null },
      { label: '🙁 거절할 때', key: 'no', opts: null }
    ],
    checks: ['자신 있게 발표했나요?', '제안과 대답을 알맞게 말했나요?', '친구의 발표를 존중하며 들었나요?']
  },
  th: ['sock', 'sea', 'sun', 'zoo', 'quiz', 'zebra']
};
(function () {
  var L = window.LESSON;
  L.card.rows[0].opts = L.sports.map(function (s) { return { en: "Let's play " + s.id + '!', ko: s.ko + '을 하자', emoji: s.emoji }; });
  L.card.rows[1].opts = [{ en: 'Sounds good!', ko: '좋아!', emoji: '😊' }, { en: 'Sure.', ko: '좋아.', emoji: '👍' }, { en: 'Great!', ko: '대단해!', emoji: '🎉' }];
  L.card.rows[2].opts = [{ en: "Sorry, I can't. I'm busy.", ko: '미안해, 바빠', emoji: '🙁' }, { en: "Sorry, I can't. I'm tired.", ko: '미안해, 피곤해', emoji: '😴' }, { en: "Sorry, I can't.", ko: '미안해, 못 해', emoji: '🙏' }];
})();
