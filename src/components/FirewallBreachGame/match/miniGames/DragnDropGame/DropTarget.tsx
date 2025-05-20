import { useCallback } from 'react'
import { useDrop } from 'react-dnd'
import React from 'react'
import { Logo } from '../conf'
import Image from 'next/image'

/*interface Logo {
  url: string
  description?: string
  [key: string]: unknown
}*/

interface LogoItem {
  id: string | number
  url: string
  description?: string
}

interface DropTargetProps {
  name: string
  correctLogoId: string
  onDrop: (name: string, item: Logo, correctLogoId: string) => void
  hasLogo: boolean
  matchedLogo: Logo
  isIncorrect: boolean
  isCorrect: boolean
}

export function DropTarget({ name, correctLogoId, onDrop, hasLogo, matchedLogo, isIncorrect, isCorrect }: DropTargetProps) {
  const canDropItem = useCallback(() => {
    return !hasLogo
  }, [hasLogo])

  const [{ isOver }, drop] = useDrop<LogoItem, void, { isOver: boolean }>(
    () => ({
      accept: 'logo',
      canDrop: canDropItem,
      drop: (item) => {
        if (!hasLogo) {
          onDrop(name, { ...item, id: String(item.id), description: item.description ?? '' }, correctLogoId)
        }
      },
      collect: (monitor) => ({
        isOver: !!monitor.isOver(),
      }),
    }),
    [hasLogo, correctLogoId, onDrop, name]
  )

  const getStyles = () => {
    if (isIncorrect) {
      return 'border-red-500 bg-red-600/20'
    }
    if (hasLogo && isCorrect) {
      return 'border-green-400 bg-green-900/20'
    }
    if (isOver) {
      return 'border-yellow-400 bg-gray-800'
    }
    return 'border-green-400'
  }

  return (
    <div
      ref={drop as unknown as React.RefCallback<HTMLDivElement>}
      className={`flex h-32 flex-col items-center justify-center rounded-lg border-2 p-4 transition-all duration-300 ${getStyles()}`}
      aria-label={`Área para soltar logo de ${name}`}
    >
      <p className="mb-2 text-xl font-bold text-green-400">{name}</p>
      {hasLogo && (
        // Si usas Next.js, reemplaza por <Image ... /> de next/image
        <Image src={matchedLogo.url} alt={matchedLogo.description || 'Logo seleccionado'} className="h-16 w-16 object-contain" />
      )}
      {!hasLogo && (
        <div className="flex h-16 w-16 items-center justify-center border border-dashed border-green-400">
          <span className="text-xs text-green-400">Soltar aquí</span>
        </div>
      )}
    </div>
  )
}
