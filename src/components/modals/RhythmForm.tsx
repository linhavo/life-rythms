import { useState } from 'react'
import { COLORS, SECTIONS } from '../../utils/rhythmUtils'
import type { Rhythm } from '../../types/rhythm'

interface Props {
  initial?: Partial<Rhythm>
  title: string
  submitLabel: string
  onSubmit: (data: Omit<Rhythm, 'id' | 'lastDone'>) => void
  onCancel: () => void
}

export default function RhythmForm({ initial = {}, title, submitLabel, onSubmit, onCancel }: Props) {
  const [name, setName] = useState(initial.name ?? '')
  const [rhythmDays, setRhythmDays] = useState(String(initial.rhythmDays ?? 7))
  const [dangerDays, setDangerDays] = useState(String(initial.dangerDays ?? 1))
  const [color, setColor] = useState(String(initial.color ?? 0))
  const [section, setSection] = useState(initial.section ?? '')

  const inputCls = "w-full bg-[#2a2a2a] border border-[#333] rounded-[10px] text-white text-[15px] px-[14px] py-[10px] mb-[14px] outline-none focus:border-[#555]"
  const labelCls = "text-[12px] text-[#666] block mb-[6px]"

  return (
    <>
      <h2 className="text-[17px] font-medium text-white mb-5">{title}</h2>
      <label className={labelCls}>name</label>
      <input
        className={inputCls}
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="e.g. call grandma"
        autoFocus
      />
      <div className="flex gap-[10px]">
        <div className="flex-1">
          <label className={labelCls}>every (days)</label>
          <input className={inputCls} type="number" min="1" value={rhythmDays} onChange={e => setRhythmDays(e.target.value)} />
        </div>
        <div className="flex-1">
          <label className={labelCls}>danger zone (days)</label>
          <input className={inputCls} type="number" min="0" value={dangerDays} onChange={e => setDangerDays(e.target.value)} />
        </div>
      </div>
      <div className="flex gap-[10px]">
        <div className="flex-1">
          <label className={labelCls}>color</label>
          <select className={inputCls} value={color} onChange={e => setColor(e.target.value)}>
            {COLORS.map((c, i) => <option key={i} value={i} style={{ background: '#2a2a2a' }}>{c.name}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className={labelCls}>section</label>
          <select className={inputCls} value={section} onChange={e => setSection(e.target.value)}>
            <option value="" style={{ background: '#2a2a2a' }}>none</option>
            {SECTIONS.map(s => <option key={s} value={s} style={{ background: '#2a2a2a' }}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="flex gap-[10px] mt-[6px]">
        <button className="flex-1 py-3 rounded-[12px] border border-[#333] bg-transparent text-[#888] text-[15px] cursor-pointer" onClick={onCancel}>
          cancel
        </button>
        <button
          className="flex-[2] py-3 rounded-[12px] border-none bg-[#E87E1A] text-white text-[15px] font-medium cursor-pointer"
          onClick={() => {
            if (!name.trim()) return
            onSubmit({
              name: name.trim(),
              rhythmDays: parseInt(rhythmDays) || 7,
              dangerDays: parseInt(dangerDays) || 0,
              color: parseInt(color),
              section,
            })
          }}
        >
          {submitLabel}
        </button>
      </div>
    </>
  )
}
