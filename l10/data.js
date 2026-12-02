/* 초등 영어 4 · Lesson 10 "Do You Want Some Pizza?" 학습 자료 (3D 게임)
   교사가 문장·낱말을 바꾸고 싶으면 이 파일만 고치면 됩니다. */
window.LESSON = {
  id: 'L10',
  title: 'Lesson 10 · Do You Want Some Pizza?',
  // 미션 6 희망 급식 (교과서 108쪽)
  opts: [
    { id: 'chicken', say: 'Do you want some chicken?',      ko: '치킨을 좀 먹고 싶니?',       emoji: '🍗' },
    { id: 'noodles', say: 'Do you want some noodles?',      ko: '국수를 좀 먹고 싶니?',       emoji: '🍜' },
    { id: 'pizza',   say: 'Do you want some pizza?',        ko: '피자를 좀 먹고 싶니?',       emoji: '🍕' },
    { id: 'ice',     say: 'Do you want some ice cream?',    ko: '아이스크림을 좀 먹고 싶니?', emoji: '🍦' },
    { id: 'pie',     say: 'Do you want some apple pie?',    ko: '사과파이를 좀 먹고 싶니?',   emoji: '🥧' },
    { id: 'juice',   say: 'Do you want some orange juice?', ko: '오렌지 주스를 좀 먹고 싶니?', emoji: '🧃' }
  ],
  card: { keys: ['1번 칸', '2번 칸', '3번 칸'], title: '희망 급식', plain: true },
  // 미션 4: 문장 블록
  sentences: [
    { en: 'Do you want some pizza?', ko: '피자를 좀 먹고 싶니?' },
    { en: 'Yes, please.', ko: '네, 주세요.' },
    { en: "No, thanks. I'm full.", ko: '아니, 괜찮아. 나는 배불러.' },
    { en: 'Do you want some chicken?', ko: '치킨을 좀 먹고 싶니?' }
  ],
  // 보너스: Sounds ch·sh (교과서 107쪽, 지도서 추가 단어 lunch·dish)
  keys: ['ch', 'sh'],
  th: ['chicken', 'watch', 'shirt', 'push', 'lunch', 'dish']
};
