const FAIRY_COMMENTS = [
  'わあ、すてきな魔法のピザができたね!✨',
  'とっても おいしそうな においが するよ〜🍕',
  'きみは りっぱな ピザまほうつかいだね!🪄',
  'この くみあわせ、はじめて 見たよ!センスばつぐん!💫',
  '森のみんなも きっと よろこぶよ〜🌳',
  'すごい!キラキラが とまらないよ〜🌟',
  'また いっしょに ピザを つくろうね!💜',
]

export function getFairyComment(order) {
  const index = order.id % FAIRY_COMMENTS.length
  return FAIRY_COMMENTS[index]
}
