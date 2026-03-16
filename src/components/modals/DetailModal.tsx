import type { Rhythm } from '../../types/rhythm'

interface Props {
  item: Rhythm
  onDone: () => void
  onEdit: () => void
  onDelete: () => void
  onClose: () => void
}

export default function DetailModal({ item, onDone, onEdit, onDelete, onClose }: Props) {
  return (
    <>
      <h2 className="text-[17px] font-medium text-white mb-5">{item.name}</h2>
      <p className="text-center text-[11px] text-[#444] mb-[14px] tracking-[0.3px]">
        drag the card right to refill
      </p>
      <button
        className="w-full py-[13px] rounded-[12px] border-none bg-[#E87E1A] text-white text-[15px] font-medium cursor-pointer mb-[10px]"
        onClick={onDone}
      >
        mark as done now
      </button>
      <button
        className="w-full py-3 rounded-[12px] border border-[#333] bg-transparent text-[#888] text-[15px] cursor-pointer mb-2"
        onClick={onEdit}
      >
        edit rhythm
      </button>
      <button
        className="w-full py-[11px] rounded-[12px] border border-[#3a2020] bg-transparent text-[#c44] text-[14px] cursor-pointer mt-1"
        onClick={() => { onDelete(); onClose() }}
      >
        delete
      </button>
    </>
  )
}
