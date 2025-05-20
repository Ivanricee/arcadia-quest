import { useDrag } from 'react-dnd'
import type { Ref } from 'react'
import { Logo } from '../conf'
import Image from 'next/image'

/*interface Logo {
  id: string
  url: string
  description: string
}*/

interface DraggableObjectProps {
  logo: Logo
  isMatched: boolean
}

export function DraggableObject({ logo, isMatched }: DraggableObjectProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'logo',
    item: { id: logo.id, url: logo.url, description: logo.description },
    canDrag: !isMatched,
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }))

  return (
    <div
      ref={drag as unknown as Ref<HTMLDivElement>}
      className={`m-2 h-16 w-16 cursor-pointer transition-all duration-300 ${
        isDragging ? 'scale-105 opacity-50' : 'opacity-100'
      } ${isMatched ? 'cursor-not-allowed opacity-50' : ''}`}
      aria-label={`Arrastrar logo ${logo.description}`}
    >
      <Image
        src={logo.url}
        alt={logo.description}
        className={`h-full w-full object-contain ${isDragging ? 'border-2 border-yellow-400' : ''} ${isMatched ? 'grayscale' : ''}`}
      />
    </div>
  )
}
