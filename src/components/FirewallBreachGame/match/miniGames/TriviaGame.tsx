import { useState, useEffect } from 'react'

type GameRound = {
  question: string
  type: 'multiple' | 'trueFalse'
  options: string[]
  correctAnswer: string
  feedback: {
    correct: string
    incorrect: string
  }
}

type GameConfig = {
  rounds: GameRound[]
  messages: {
    gameOver: string
    timeUp: string
  }
}

type TriviaGameProps = {
  timer: number
  onFinishMiniGame: (score: number) => void
}

export default function TriviaGame({ timer, onFinishMiniGame }: TriviaGameProps) {
  // Definición de la configuración del juego dentro del componente
  const gameConfig: GameConfig = {
    rounds: [
      {
        question: '¿Qué significa CSS en desarrollo web?',
        type: 'multiple',
        options: ['Cascading Style Sheets', 'Creative Style System', 'Code Syntax Structure', 'Compact Style Script'],
        correctAnswer: 'Cascading Style Sheets',
        feedback: {
          correct: '¡Código descifrado! CSS es Cascading Style Sheets.',
          incorrect: '¡Fallo en el hack! CSS significa Cascading Style Sheets.',
        },
      },
      {
        question: 'JavaScript es un lenguaje de backend exclusivamente.',
        type: 'trueFalse',
        options: ['Verdadero', 'Falso'],
        correctAnswer: 'Falso',
        feedback: {
          correct: '¡Código descifrado! JavaScript se usa en frontend y backend.',
          incorrect: '¡Fallo en el hack! JavaScript no es solo de backend.',
        },
      },
      {
        question: "¿Qué framework es conocido por su lema 'Una biblioteca para construir interfaces de usuario'?",
        type: 'multiple',
        options: ['React', 'Angular', 'Vue', 'Svelte'],
        correctAnswer: 'React',
        feedback: {
          correct: '¡Código descifrado! React es la respuesta correcta.',
          incorrect: '¡Fallo en el hack! Era React.',
        },
      },
      {
        question: 'HTML significa HyperText Markup Language.',
        type: 'trueFalse',
        options: ['Verdadero', 'Falso'],
        correctAnswer: 'Verdadero',
        feedback: {
          correct: '¡Código descifrado! HTML es HyperText Markup Language.',
          incorrect: '¡Fallo en el hack! HTML sí significa eso.',
        },
      },
      {
        question: '¿Qué método HTTP se usa para enviar datos al servidor?',
        type: 'multiple',
        options: ['GET', 'POST', 'PUT', 'DELETE'],
        correctAnswer: 'POST',
        feedback: {
          correct: '¡Código descifrado! POST es para enviar datos.',
          incorrect: '¡Fallo en el hack! La respuesta era POST.',
        },
      },
    ],
    messages: {
      gameOver: '¡Misión completada! Tu puntaje final: {score}/5',
      timeUp: '¡Tiempo agotado! Hack fallido. Puntaje: {score}/5',
    },
  }

  const [currentRound, setCurrentRound] = useState<number>(0)
  const [score, setScore] = useState<number>(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isGameOver, setIsGameOver] = useState<boolean>(false)
  const [gameOverMessage, setGameOverMessage] = useState<string>('')

  // Calcular porcentaje de tiempo restante
  const timerPercentage = (timer / 60) * 100

  // Obtener la ronda actual
  const currentQuestion = gameConfig.rounds[currentRound]

  useEffect(() => {
    // Verificar si el timer llegó a 0
    if (timer === 0 && !isGameOver) {
      setIsGameOver(true)
      const message = gameConfig.messages.timeUp.replace('{score}', score.toString())
      setGameOverMessage(message)
      onFinishMiniGame(score)
    }
  }, [timer, isGameOver, score, onFinishMiniGame])

  // Manejar la selección de respuesta
  const handleAnswerSelect = (answer: string) => {
    if (selectedAnswer !== null) return // Ya se seleccionó una respuesta

    setSelectedAnswer(answer)

    if (answer === currentQuestion.correctAnswer) {
      setScore((prevScore) => prevScore + 1)
    }
  }

  // Ir a la siguiente ronda
  const handleNextRound = () => {
    if (currentRound >= gameConfig.rounds.length - 1) {
      // Juego terminado
      setIsGameOver(true)
      const message = gameConfig.messages.gameOver.replace('{score}', score.toString())
      setGameOverMessage(message)
      onFinishMiniGame(score)
      return
    }

    setCurrentRound((prevRound) => prevRound + 1)
    setSelectedAnswer(null)
  }

  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-green-500 bg-gray-900 p-6 font-mono text-green-400 shadow-lg">
      {/* Barra de progreso y puntaje */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between">
          <div className="text-sm">TIEMPO RESTANTE: {timer}s</div>
          <div className="text-sm">PUNTUACIÓN: {score}/5</div>
        </div>
        <div className="mb-4 h-2 w-full rounded-full bg-gray-800">
          <div className="h-full rounded-full bg-green-500 transition-all duration-1000" style={{ width: `${timerPercentage}%` }}></div>
        </div>
      </div>

      {/* Contenido del juego */}
      {!isGameOver ? (
        <div className="space-y-6">
          {/* Indicador de ronda */}
          <div className="mb-2 text-xs text-green-300">RONDA {currentRound + 1}/5</div>

          {/* Pregunta */}
          <div className="mb-4 text-xl">
            <span className="text-green-500">&gt;</span> {currentQuestion.question}
          </div>

          {/* Opciones de respuesta */}
          <div className="grid gap-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={selectedAnswer !== null}
                className={`flex items-center rounded border p-3 text-left
                  ${
                    selectedAnswer === null
                      ? 'hover:bg-opacity-30 border-green-500 hover:border-green-400 hover:bg-green-900'
                      : selectedAnswer === option
                        ? option === currentQuestion.correctAnswer
                          ? 'bg-opacity-30 border-green-400 bg-green-900'
                          : 'bg-opacity-30 border-red-500 bg-red-900'
                        : option === currentQuestion.correctAnswer && selectedAnswer !== null
                          ? 'bg-opacity-30 border-green-400 bg-green-900'
                          : 'border-gray-600 opacity-50'
                  }`}
              >
                <span className="mr-2 text-sm">{index + 1}</span>
                <span>{option}</span>
              </button>
            ))}
          </div>

          {/* Feedback de respuesta */}
          {selectedAnswer && (
            <div
              className={`mt-4 rounded p-3 ${
                selectedAnswer === currentQuestion.correctAnswer ? 'bg-opacity-20 bg-green-900' : 'bg-opacity-20 bg-red-900'
              }`}
            >
              <div className="flex items-center">
                <span className="mr-2 text-2xl">{selectedAnswer === currentQuestion.correctAnswer ? '✓' : '✗'}</span>
                <span>
                  {selectedAnswer === currentQuestion.correctAnswer ? currentQuestion.feedback.correct : currentQuestion.feedback.incorrect}
                </span>
              </div>
            </div>
          )}

          {/* Botón Siguiente */}
          {selectedAnswer !== null && (
            <button
              onClick={handleNextRound}
              className="mt-4 w-full rounded bg-green-600 px-4 py-2 font-bold text-black transition-colors hover:bg-green-700"
            >
              {currentRound >= gameConfig.rounds.length - 1 ? 'FINALIZAR HACK' : 'SIGUIENTE RONDA'}
            </button>
          )}
        </div>
      ) : (
        // Pantalla de fin de juego
        <div className="py-8 text-center">
          <div className="mb-4 text-3xl text-green-500">{gameOverMessage}</div>
          <div className="mb-6 text-6xl">{score}/5</div>
          <div className="border-t border-green-700 pt-4 text-sm">
            {score === 5 ? 'HACKEO EXITOSO! ACCESO COMPLETO CONCEDIDO' : 'HACKEO PARCIAL. REINICIA PARA INTENTAR DE NUEVO'}
          </div>
        </div>
      )}

      {/* Decoración de estilo "hacker" */}
      <div className="mt-8 overflow-hidden text-xs text-green-700">
        <div>{`/* Sistema comprometido: ${Math.floor(Math.random() * 100)}% */`}</div>
        <div>{`/* Nodos de acceso: ${Math.floor(Math.random() * 10)}/10 */`}</div>
        <div>{`/* Firewalls desactivados: ${Math.floor(Math.random() * 5)}/5 */`}</div>
      </div>
    </div>
  )
}
