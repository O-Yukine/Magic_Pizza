import { useEffect, useState } from 'react'

const STAGES = [
  { emoji: '🥣', message: '生地をこねこね中…' },
  { emoji: '🧚', message: '妖精がキラキラをふりかけているよ…' },
  { emoji: '🐉', message: 'ドラゴンが炎であぶっているよ…' },
  { emoji: '🦄', message: 'ユニコーンがさいごの魔法をかけているよ…' },
]

const STAGE_DURATION_MS = 800

export default function MagicCastingOverlay({ onComplete }) {
  const [stageIndex, setStageIndex] = useState(0)

  useEffect(() => {
    const isLastStage = stageIndex >= STAGES.length - 1
    const timer = setTimeout(() => {
      if (isLastStage) {
        onComplete()
      } else {
        setStageIndex((index) => index + 1)
      }
    }, STAGE_DURATION_MS)

    return () => clearTimeout(timer)
  }, [stageIndex, onComplete])

  const stage = STAGES[stageIndex]

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-magic-primary-dark/95 px-6 text-center text-white">
      <div className="animate-bounce text-8xl">{stage.emoji}</div>
      <p className="text-xl font-bold">{stage.message}</p>
      <div className="flex gap-2">
        {STAGES.map((s, index) => (
          <div
            key={s.emoji}
            className={
              index <= stageIndex ? 'h-2 w-8 rounded-full bg-white' : 'h-2 w-8 rounded-full bg-white/30'
            }
          />
        ))}
      </div>
    </div>
  )
}
