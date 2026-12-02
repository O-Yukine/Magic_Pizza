import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IngredientCard from '../components/order/IngredientCard'
import MagicCastingOverlay from '../components/order/MagicCastingOverlay'
import StepIndicator from '../components/order/StepIndicator'
import { apiFetch } from '../lib/apiClient'

const STEPS = [
  { key: 'dough', label: 'せいち', title: 'せいちを えらんでね', multi: false },
  { key: 'shape', label: 'かたち', title: 'かたちを えらんでね', multi: false },
  { key: 'sauce', label: 'ソース', title: 'ソースを えらんでね', multi: false },
  { key: 'topping', label: 'トッピング', title: 'トッピングを えらんでね(なんこでもOK!)', multi: true },
]

export default function OrderPage() {
  const navigate = useNavigate()

  const [loadState, setLoadState] = useState('loading')
  const [ingredientsByCategory, setIngredientsByCategory] = useState({
    dough: [],
    shape: [],
    sauce: [],
    topping: [],
  })

  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [selected, setSelected] = useState({ dough: null, shape: null, sauce: null, topping: [] })
  const [isCasting, setIsCasting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    let cancelled = false

    apiFetch('/ingredients')
      .then((res) => {
        if (cancelled) return
        const grouped = { dough: [], shape: [], sauce: [], topping: [] }
        for (const ingredient of res.data) {
          grouped[ingredient.category]?.push(ingredient)
        }
        setIngredientsByCategory(grouped)
        setLoadState('ready')
      })
      .catch(() => {
        if (!cancelled) setLoadState('error')
      })

    return () => {
      cancelled = true
    }
  }, [])

  if (loadState === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center text-xl font-bold text-magic-primary-dark">
        🍕 ざいりょうを よみこみちゅう…
      </div>
    )
  }

  if (loadState === 'error') {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg font-bold text-magic-primary-dark">ざいりょうが よみこめなかったよ…</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-full bg-magic-primary px-6 py-3 font-bold text-white shadow-lg shadow-magic-primary/40"
        >
          もういちど ためす
        </button>
      </div>
    )
  }

  const currentStep = STEPS[currentStepIndex]
  const isLastStep = currentStepIndex === STEPS.length - 1
  const canProceed = currentStep.multi ? true : Boolean(selected[currentStep.key])

  const isIngredientSelected = (ingredient) => {
    if (currentStep.multi) {
      return selected[currentStep.key].some((item) => item.id === ingredient.id)
    }
    return selected[currentStep.key]?.id === ingredient.id
  }

  const handleSelect = (ingredient) => {
    setSelected((prev) => {
      if (currentStep.multi) {
        const alreadySelected = prev[currentStep.key].some((item) => item.id === ingredient.id)
        return {
          ...prev,
          [currentStep.key]: alreadySelected
            ? prev[currentStep.key].filter((item) => item.id !== ingredient.id)
            : [...prev[currentStep.key], ingredient],
        }
      }
      return { ...prev, [currentStep.key]: ingredient }
    })
  }

  const goBack = () => setCurrentStepIndex((index) => Math.max(0, index - 1))
  const goNext = () => setCurrentStepIndex((index) => Math.min(STEPS.length - 1, index + 1))

  const handleCastMagic = () => {
    setSubmitError('')
    setIsCasting(true)
  }

  const handleCastComplete = async () => {
    try {
      const res = await apiFetch('/orders', {
        method: 'POST',
        body: {
          dough_id: selected.dough.id,
          shape_id: selected.shape.id,
          sauce_id: selected.sauce.id,
          toppings: selected.topping.map((item) => item.id),
        },
      })
      navigate(`/orders/${res.data.id}`)
    } catch {
      setIsCasting(false)
      setSubmitError('まほうが うまくいかなかったよ。もういちど ためしてね。')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-magic-primary/10 via-white to-magic-primary/5 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        <header className="mb-6 text-center">
          <h1 className="text-2xl font-bold text-magic-primary-dark">🪄 まほうのピザづくり</h1>
        </header>

        <div className="mb-8">
          <StepIndicator steps={STEPS} currentStepIndex={currentStepIndex} />
        </div>

        <h2 className="mb-6 text-center text-xl font-bold text-magic-primary-dark">{currentStep.title}</h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {ingredientsByCategory[currentStep.key].map((ingredient) => (
            <IngredientCard
              key={ingredient.id}
              ingredient={ingredient}
              selected={isIngredientSelected(ingredient)}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {submitError && (
          <p className="mt-6 rounded-2xl bg-pink-50 px-4 py-3 text-center text-sm font-bold text-pink-600">
            {submitError}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goBack}
            className={
              currentStepIndex === 0
                ? 'invisible rounded-full px-6 py-4 text-lg font-bold'
                : 'rounded-full px-6 py-4 text-lg font-bold text-magic-primary-dark hover:bg-magic-primary/10'
            }
          >
            ← もどる
          </button>

          {isLastStep ? (
            <button
              type="button"
              onClick={handleCastMagic}
              disabled={!canProceed}
              className="flex-1 rounded-full bg-magic-primary py-4 text-lg font-bold text-white shadow-lg shadow-magic-primary/40 transition hover:bg-magic-primary-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              🪄 まほうをかける
            </button>
          ) : (
            <button
              type="button"
              onClick={goNext}
              disabled={!canProceed}
              className="flex-1 rounded-full bg-magic-primary py-4 text-lg font-bold text-white shadow-lg shadow-magic-primary/40 transition hover:bg-magic-primary-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              つぎへ
            </button>
          )}
        </div>
      </div>

      {isCasting && <MagicCastingOverlay onComplete={handleCastComplete} />}
    </div>
  )
}
