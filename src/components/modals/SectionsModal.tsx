interface Props {
  sections: string[]
  active: string | null
  onChange: (section: string | null) => void
  onClose: () => void
}

export default function SectionsModal({ sections, active, onChange, onClose }: Props) {
  return (
    <>
      <h2 className="text-[17px] font-medium text-white mb-5">sections</h2>
      {['All', ...sections].map(s => (
        <button
          key={s}
          className="w-full py-3 rounded-[12px] border border-[#333] bg-transparent text-[15px] cursor-pointer mb-2"
          style={{ color: (active === s || (!active && s === 'All')) ? '#E87E1A' : '#888' }}
          onClick={() => { onChange(s === 'All' ? null : s); onClose() }}
        >
          {s.toLowerCase()}
        </button>
      ))}
    </>
  )
}
