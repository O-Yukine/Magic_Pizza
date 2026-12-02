const EMOJI_BY_NAME = {
  くも生地: '☁️',
  お月様生地: '🌙',
  おほしさま生地: '⭐',
  にじ生地: '🌈',

  ユニコーン型: '🦄',
  ドラゴン型: '🐉',
  ハート型: '💖',
  おほしさま型: '🌟',

  ギャラクシーソース: '✨',
  はちみつソース: '🍯',
  トマトソース: '🍅',
  ベリーソース: '🫐',

  星チーズ: '🧀',
  いちごマシュマロ: '🍓',
  ドラゴンベーコン: '🥓',
  にじいろスプリンクル: '🎊',
}

const FALLBACK_EMOJI_BY_CATEGORY = {
  dough: '🌾',
  shape: '⚪',
  sauce: '🥫',
  topping: '🍀',
}

export function getIngredientEmoji(ingredient) {
  return EMOJI_BY_NAME[ingredient.name] ?? FALLBACK_EMOJI_BY_CATEGORY[ingredient.category] ?? '🍕'
}
