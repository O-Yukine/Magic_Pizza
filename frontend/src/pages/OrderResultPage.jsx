import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getFairyComment } from '../lib/fairyComment'
import { getIngredientEmoji } from '../lib/ingredientEmoji'
import { apiFetch } from '../lib/apiClient'

function IngredientChip({ ingredient }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-magic-primary/10 px-3 py-1.5 text-sm font-bold text-magic-primary-dark">
      <span className="text-lg">{getIngredientEmoji(ingredient)}</span>
      {ingredient.name}
    </span>
  )
}

export default function OrderResultPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [loadState, setLoadState] = useState('loading')
  const [order, setOrder] = useState(null)
  const [isPublishing, setIsPublishing] = useState(false)
  const [publishError, setPublishError] = useState('')

  useEffect(() => {
    let cancelled = false

    apiFetch(`/orders/${id}`)
      .then((res) => {
        if (cancelled) return
        setOrder(res.data)
        setLoadState('ready')
      })
      .catch(() => {
        if (!cancelled) setLoadState('error')
      })

    return () => {
      cancelled = true
    }
  }, [id])

  const handlePublish = async () => {
    setPublishError('')
    setIsPublishing(true)
    try {
      const res = await apiFetch(`/orders/${id}`, {
        method: 'PATCH',
        body: { is_public: true },
      })
      setOrder(res.data)
    } catch {
      setPublishError('こうかいに しっぱいしちゃった。もういちど ためしてね。')
    } finally {
      setIsPublishing(false)
    }
  }

  if (loadState === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center text-xl font-bold text-magic-primary-dark">
        🍕 ピザを よみこみちゅう…
      </div>
    )
  }

  if (loadState === 'error') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg font-bold text-magic-primary-dark">ピザが 見つからなかったよ…</p>
        <button
          type="button"
          onClick={() => navigate('/order')}
          className="rounded-full bg-magic-primary px-6 py-3 font-bold text-white shadow-lg shadow-magic-primary/40"
        >
          あたらしく つくる
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-magic-primary/10 via-white to-magic-primary/5 px-4 py-10">
      <div className="mx-auto max-w-md text-center">
        <p className="text-lg font-bold text-magic-primary-dark">🎉 できあがり! 🎉</p>

        <div className="mt-4 rounded-[2.5rem] bg-white p-8 shadow-xl shadow-magic-primary/20">
          <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-magic-primary/10 text-8xl">
            {getIngredientEmoji(order.shape)}
          </div>

          <h1 className="mt-6 text-2xl font-bold text-magic-primary-dark">{order.pizza_name}</h1>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <IngredientChip ingredient={order.dough} />
            <IngredientChip ingredient={order.sauce} />
            {order.toppings.map((topping) => (
              <IngredientChip key={topping.id} ingredient={topping} />
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-3xl bg-magic-primary/5 p-4 text-left">
            <span className="text-3xl">🧚</span>
            <p className="text-sm font-bold text-magic-primary-dark">{getFairyComment(order)}</p>
          </div>
        </div>

        {publishError && (
          <p className="mt-4 rounded-2xl bg-pink-50 px-4 py-3 text-sm font-bold text-pink-600">{publishError}</p>
        )}

        <div className="mt-8 flex flex-col gap-3">
          <button
            type="button"
            onClick={handlePublish}
            disabled={isPublishing || order.is_public}
            className="rounded-full bg-magic-primary py-4 text-lg font-bold text-white shadow-lg shadow-magic-primary/40 transition hover:bg-magic-primary-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {order.is_public ? '✨ みんなに こうかいちゅう!' : isPublishing ? 'こうかいちゅう…' : 'みんなに見せる'}
          </button>

          <button
            type="button"
            onClick={() => navigate('/gallery')}
            className="rounded-full border-4 border-magic-primary/30 py-4 text-lg font-bold text-magic-primary-dark transition hover:bg-magic-primary/10 active:scale-95"
          >
            保存する
          </button>

          <button
            type="button"
            onClick={() => navigate('/order')}
            className="py-3 text-base font-bold text-magic-primary-dark/70 underline decoration-2 underline-offset-4"
          >
            もう一回作る
          </button>
        </div>
      </div>
    </div>
  )
}
