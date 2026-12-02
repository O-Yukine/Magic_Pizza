import { useNavigate } from 'react-router-dom'
import { getIngredientEmoji } from '../../lib/ingredientEmoji'

export default function OrderCard({ order, variant, onToggleLike }) {
  const navigate = useNavigate()

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/orders/${order.id}`)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') navigate(`/orders/${order.id}`)
      }}
      className="flex w-full cursor-pointer items-center gap-4 rounded-3xl bg-white p-4 text-left shadow-md shadow-magic-primary/10 transition hover:shadow-lg active:scale-[0.98]"
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-magic-primary/10 text-4xl">
        {getIngredientEmoji(order.shape)}
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate font-bold text-magic-primary-dark">{order.pizza_name}</p>

        {(variant === 'public' || variant === 'admin') && order.user && (
          <p className="text-xs text-gray-400">{order.user.name} さん</p>
        )}

        {(variant === 'mine' || variant === 'admin') && (
          <span
            className={
              order.is_public
                ? 'mt-1 inline-block rounded-full bg-green-100 px-2 py-0.5 text-xs font-bold text-green-600'
                : 'mt-1 inline-block rounded-full bg-gray-100 px-2 py-0.5 text-xs font-bold text-gray-500'
            }
          >
            {order.is_public ? '公開中' : 'ひみつ'}
          </span>
        )}
      </div>

      {variant === 'public' && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            onToggleLike(order)
          }}
          className="flex shrink-0 flex-col items-center gap-0.5 rounded-2xl px-3 py-2 hover:bg-pink-50"
        >
          <span className="text-2xl">{order.is_liked_by_me ? '❤️' : '🤍'}</span>
          <span className="text-xs font-bold text-gray-400">{order.likes_count ?? 0}</span>
        </button>
      )}

      {variant === 'admin' && (
        <div className="flex shrink-0 flex-col items-center gap-0.5 px-3 py-2">
          <span className="text-2xl">❤️</span>
          <span className="text-xs font-bold text-gray-400">{order.likes_count ?? 0}</span>
        </div>
      )}
    </div>
  )
}
