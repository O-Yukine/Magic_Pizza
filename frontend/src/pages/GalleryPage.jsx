import { useEffect, useState } from 'react'
import OrderCard from '../components/gallery/OrderCard'
import { useAuth } from '../context/AuthContext'
import { apiFetch } from '../lib/apiClient'

const EMPTY_TAB_STATE = { items: [], nextUrl: null, loadState: 'idle' }

export default function GalleryPage() {
  const { user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const mineEndpoint = isAdmin ? '/admin/orders' : '/orders'
  const mineLabel = isAdmin ? 'みんなの注文(かんりしゃ)' : '自分の履歴'
  const mineVariant = isAdmin ? 'admin' : 'mine'

  const [activeTab, setActiveTab] = useState('mine')
  const [tabState, setTabState] = useState({ mine: EMPTY_TAB_STATE, public: EMPTY_TAB_STATE })
  const [likeError, setLikeError] = useState('')

  const loadTab = (tab) => {
    setTabState((prev) => ({ ...prev, [tab]: { ...prev[tab], loadState: 'loading' } }))
    const endpoint = tab === 'mine' ? mineEndpoint : '/gallery'

    apiFetch(endpoint)
      .then((res) => {
        setTabState((prev) => ({
          ...prev,
          [tab]: { items: res.data, nextUrl: res.links?.next ?? null, loadState: 'ready' },
        }))
      })
      .catch(() => {
        setTabState((prev) => ({ ...prev, [tab]: { ...prev[tab], loadState: 'error' } }))
      })
  }

  useEffect(() => {
    if (tabState[activeTab].loadState === 'idle') {
      loadTab(activeTab)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab])

  const loadMore = (tab) => {
    const nextUrl = tabState[tab].nextUrl
    if (!nextUrl) return

    setTabState((prev) => ({ ...prev, [tab]: { ...prev[tab], loadState: 'loading' } }))
    apiFetch(nextUrl)
      .then((res) => {
        setTabState((prev) => ({
          ...prev,
          [tab]: {
            items: [...prev[tab].items, ...res.data],
            nextUrl: res.links?.next ?? null,
            loadState: 'ready',
          },
        }))
      })
      .catch(() => {
        setTabState((prev) => ({ ...prev, [tab]: { ...prev[tab], loadState: 'error' } }))
      })
  }

  const handleToggleLike = async (order) => {
    setLikeError('')
    const wasLiked = order.is_liked_by_me

    const applyLikeChange = (liked) => {
      setTabState((prev) => ({
        ...prev,
        public: {
          ...prev.public,
          items: prev.public.items.map((item) =>
            item.id === order.id
              ? { ...item, is_liked_by_me: liked, likes_count: item.likes_count + (liked ? 1 : -1) }
              : item,
          ),
        },
      }))
    }

    applyLikeChange(!wasLiked)

    try {
      await apiFetch(`/orders/${order.id}/like`, { method: wasLiked ? 'DELETE' : 'POST' })
    } catch {
      applyLikeChange(wasLiked)
      setLikeError('いいねが うまくいかなかったよ。もういちど ためしてね。')
    }
  }

  const currentTabState = tabState[activeTab]

  return (
    <div className="min-h-screen bg-gradient-to-b from-magic-primary/10 via-white to-magic-primary/5 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-6 text-center text-2xl font-bold text-magic-primary-dark">🖼️ ギャラリー</h1>

        <div className="mb-6 flex gap-2 rounded-full bg-white p-1.5 shadow-inner shadow-magic-primary/10">
          <button
            type="button"
            onClick={() => setActiveTab('mine')}
            className={
              activeTab === 'mine'
                ? 'flex-1 rounded-full bg-magic-primary py-3 text-sm font-bold text-white transition'
                : 'flex-1 rounded-full py-3 text-sm font-bold text-magic-primary-dark transition'
            }
          >
            {mineLabel}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('public')}
            className={
              activeTab === 'public'
                ? 'flex-1 rounded-full bg-magic-primary py-3 text-sm font-bold text-white transition'
                : 'flex-1 rounded-full py-3 text-sm font-bold text-magic-primary-dark transition'
            }
          >
            みんなの公開ピザ
          </button>
        </div>

        {likeError && (
          <p className="mb-4 rounded-2xl bg-pink-50 px-4 py-3 text-center text-sm font-bold text-pink-600">
            {likeError}
          </p>
        )}

        {currentTabState.loadState === 'loading' && currentTabState.items.length === 0 && (
          <p className="text-center font-bold text-magic-primary-dark">🍕 よみこみちゅう…</p>
        )}

        {currentTabState.loadState === 'error' && (
          <p className="text-center font-bold text-magic-primary-dark">よみこめなかったよ…</p>
        )}

        {currentTabState.loadState === 'ready' && currentTabState.items.length === 0 && (
          <p className="text-center text-gray-400">まだピザが ないよ🍕</p>
        )}

        <div className="flex flex-col gap-3">
          {currentTabState.items.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              variant={activeTab === 'mine' ? mineVariant : 'public'}
              onToggleLike={handleToggleLike}
            />
          ))}
        </div>

        {currentTabState.nextUrl && (
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => loadMore(activeTab)}
              disabled={currentTabState.loadState === 'loading'}
              className="rounded-full border-4 border-magic-primary/30 px-6 py-3 font-bold text-magic-primary-dark disabled:opacity-50"
            >
              もっと見る
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
