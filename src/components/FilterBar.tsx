interface Props {
  sections: string[]
  active: string | null
  onChange: (section: string | null) => void
}

export default function FilterBar({ sections, active, onChange }: Props) {
  if (!sections.length) return null
  return (
    <div className="flex gap-2 mb-4 flex-wrap">
      <button
        className={`text-[12px] px-3 py-1 rounded-[20px] border transition-all duration-200 cursor-pointer ${
          !active ? 'bg-[#333] text-white border-[#444]' : 'bg-transparent text-[#888] border-[#333]'
        }`}
        onClick={() => onChange(null)}
      >
        all
      </button>
      {sections.map(s => (
        <button
          key={s}
          className={`text-[12px] px-3 py-1 rounded-[20px] border transition-all duration-200 cursor-pointer ${
            active === s ? 'bg-[#333] text-white border-[#444]' : 'bg-transparent text-[#888] border-[#333]'
          }`}
          onClick={() => onChange(s)}
        >
          {s.toLowerCase()}
        </button>
      ))}
    </div>
  )
}
