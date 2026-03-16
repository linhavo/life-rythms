import { useRef, useState } from 'react'
import type { Rhythm } from '../types/rhythm'
import { COLORS, getPct, getTimeLeft, isDanger } from '../utils/rhythmUtils'

interface Props {
  item: Rhythm
  onTap: (id: number) => void
  onRefill: (id: number) => void
}

export default function Card({ item, onTap, onRefill }: Props) {
  const pct = getPct(item)
  const col = COLORS[item.color % COLORS.length]
  const danger = isDanger(item)
  const fillColor = danger ? '#C0392B' : col.fill
  const emptyColor = danger ? '#5A1010' : col.empty

  const dragStartX = useRef<number | null>(null)
  const dragging = useRef(false)
  const [dragPct, setDragPct] = useState(0)

  function handleDragEnd(completed: boolean) {
    if (completed && dragPct > 0.85) {
      onRefill(item.id)
    } else if (!dragging.current) {
      onTap(item.id)
    }
    dragStartX.current = null
    dragging.current = false
    setDragPct(0)
  }

  return (
    <div
      className="relative rounded-[14px] overflow-hidden h-20 cursor-pointer select-none touch-pan-y"
      onMouseDown={e => { dragStartX.current = e.clientX; dragging.current = false }}
      onMouseMove={e => {
        if (dragStartX.current === null) return
        const dx = e.clientX - dragStartX.current
        if (Math.abs(dx) > 8) dragging.current = true
        if (dragging.current && dx > 0) {
          const w = (e.currentTarget as HTMLElement).offsetWidth
          setDragPct(Math.min(1, (pct * w + dx) / w))
        }
      }}
      onMouseUp={() => handleDragEnd(dragging.current)}
      onMouseLeave={() => {
        dragStartX.current = null
        dragging.current = false
        setDragPct(0)
      }}
      onTouchStart={e => { dragStartX.current = e.touches[0].clientX; dragging.current = false }}
      onTouchMove={e => {
        if (dragStartX.current === null) return
        const dx = e.touches[0].clientX - dragStartX.current
        if (Math.abs(dx) > 8) dragging.current = true
        if (dragging.current && dx > 0) {
          const w = (e.currentTarget as HTMLElement).offsetWidth
          setDragPct(Math.min(1, (pct * w + dx) / w))
        }
      }}
      onTouchEnd={() => handleDragEnd(dragging.current)}
    >
      {/* background */}
      <div className="absolute inset-0 rounded-[14px]" style={{ background: emptyColor }} />
      {/* fill */}
      <div
        className="absolute top-0 left-0 bottom-0 rounded-[14px] transition-[width] duration-[600ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
        style={{ width: `${pct * 100}%`, background: fillColor }}
      />
      {/* drag fill */}
      <div
        className="absolute top-0 left-0 bottom-0 rounded-[14px] opacity-40 pointer-events-none transition-[width] duration-[50ms]"
        style={{ width: `${dragPct * 100}%`, background: fillColor }}
      />
      {/* content */}
      <div className="relative z-10 px-[18px] py-[14px] h-full flex flex-col justify-center">
        <div className="text-[18px] font-medium text-[#1a1a1a] tracking-[-0.2px] leading-[1.2]">
          {item.name}
        </div>
        <div className="text-[13px] text-black/50 mt-[3px]">
          {getTimeLeft(item)}
        </div>
      </div>
    </div>
  )
}
