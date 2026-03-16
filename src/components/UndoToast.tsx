interface Props {
  message: string
  visible: boolean
  onUndo: () => void
}

export default function UndoToast({ message, visible, onUndo }: Props) {
  return (
    <div
      className={`absolute bottom-5 left-1/2 -translate-x-1/2 bg-[#2a2a2a] text-white border border-[#444] rounded-[20px] px-[18px] py-2 text-[13px] z-20 whitespace-nowrap flex gap-3 items-center transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        visible ? 'translate-y-0' : 'translate-y-[60px]'
      }`}
    >
      <span>{message}</span>
      <button
        className="bg-transparent border-none text-[#E87E1A] text-[13px] cursor-pointer p-0 font-medium"
        onClick={onUndo}
      >
        Undo
      </button>
    </div>
  )
}
