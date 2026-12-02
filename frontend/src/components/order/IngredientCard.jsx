import { getIngredientEmoji } from '../../lib/ingredientEmoji'

export default function IngredientCard({ ingredient, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(ingredient)}
      className={
        'relative flex flex-col items-center gap-2 rounded-3xl border-4 p-5 text-center transition active:scale-95 ' +
        (selected
          ? 'border-magic-primary bg-magic-primary/10 shadow-lg shadow-magic-primary/30'
          : 'border-transparent bg-white shadow-md shadow-magic-primary/10 hover:border-magic-primary/30')
      }
    >
      {ingredient.is_limited && (
        <span className="absolute -top-2 -right-2 rounded-full bg-pink-400 px-2 py-1 text-xs font-bold text-white shadow">
          げんてい!
        </span>
      )}
      {selected && (
        <span className="absolute -top-2 -left-2 flex h-7 w-7 items-center justify-center rounded-full bg-magic-primary text-sm text-white shadow">
          ✓
        </span>
      )}
      <span className="text-5xl">{getIngredientEmoji(ingredient)}</span>
      <span className="text-base font-bold text-magic-primary-dark">{ingredient.name}</span>
    </button>
  )
}
