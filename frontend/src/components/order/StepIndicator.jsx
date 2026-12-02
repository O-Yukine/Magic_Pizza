export default function StepIndicator({ steps, currentStepIndex }) {
  return (
    <div className="flex items-center justify-center gap-3">
      {steps.map((step, index) => (
        <div
          key={step.key}
          className={
            index === currentStepIndex
              ? 'h-4 w-4 rounded-full bg-magic-primary transition-all'
              : 'h-3 w-3 rounded-full bg-magic-primary/25 transition-all'
          }
          title={step.label}
        />
      ))}
    </div>
  )
}
