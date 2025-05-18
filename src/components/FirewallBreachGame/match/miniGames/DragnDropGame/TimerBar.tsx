type TimerBarProps = {
  timeLeft: number
  totalTime: number
}

export function TimerBar({ timeLeft, totalTime }: TimerBarProps) {
  const percentage = (timeLeft / totalTime) * 100
  const getColorClass = () => {
    if (percentage > 66) return 'bg-green-500'
    if (percentage > 33) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-800">
      <div className={`h-full transition-all duration-300 ${getColorClass()}`} style={{ width: `${percentage}%` }}></div>
    </div>
  )
}
