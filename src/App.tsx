import { useState, useEffect, useRef } from 'react'
import { useRhythms } from './hooks/useRhythms'
import Card from './components/Card'
import FilterBar from './components/FilterBar'
import UndoToast from './components/UndoToast'
import Modal from './components/modals/Modal'
import DetailModal from './components/modals/DetailModal'
import RhythmForm from './components/modals/RhythmForm'
import SectionsModal from './components/modals/SectionsModal'
import type { ModalMode } from './types/rhythm'

export default function App() {
  const rhythms = useRhythms()
  const [activeFilter, setActiveFilter] = useState<string | null>(null)
  const [modalMode, setModalMode] = useState<ModalMode>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [undoVisible, setUndoVisible] = useState(false)
  const [undoMessage, setUndoMessage] = useState('')
  const undoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const undoDataRef = useRef<{ id: number; prevTime: number } | null>(null)

  // re-render every minute to keep time displays fresh
  useEffect(() => {
    const interval = setInterval(() => {}, 60000)
    return () => clearInterval(interval)
  }, [])

  function showUndo(message: string, id: number, prevTime: number) {
    undoDataRef.current = { id, prevTime }
    setUndoMessage(message)
    setUndoVisible(true)
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current)
    undoTimerRef.current = setTimeout(() => {
      setUndoVisible(false)
      undoDataRef.current = null
    }, 5000)
  }

  function handleRefill(id: number) {
    const item = rhythms.getItem(id)
    if (!item) return
    const prevTime = item.lastDone
    rhythms.refillRhythm(id)
    showUndo(`"${item.name}" refilled`, id, prevTime)
  }

  function handleUndo() {
    if (!undoDataRef.current) return
    rhythms.setLastDone(undoDataRef.current.id, undoDataRef.current.prevTime)
    setUndoVisible(false)
    undoDataRef.current = null
    if (undoTimerRef.current) clearTimeout(undoTimerRef.current)
  }

  function closeModal() {
    setModalMode(null)
    setSelectedId(null)
  }

  const selectedItem = selectedId !== null ? rhythms.getItem(selectedId) : undefined
  const sorted = rhythms.getSorted(activeFilter)
  const usedSections = rhythms.getUsedSections()

  return (
    <div className="bg-[#111] min-h-dvh py-4 px-4 max-w-[390px] mx-auto relative">
      {/* top bar */}
      <div className="flex justify-between items-center mb-5 px-1">
        <h1 className="text-[20px] font-medium text-white tracking-[-0.3px]">Rhythms</h1>
        <button
          className="bg-transparent border-none cursor-pointer text-[#aaa] p-1 rounded-lg flex items-center justify-center hover:text-white transition-colors"
          onClick={() => setModalMode('sections')}
          title="Filter by section"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="2" y="5" width="16" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="2" y="9.25" width="12" height="1.5" rx="0.75" fill="currentColor" />
            <rect x="2" y="13.5" width="8" height="1.5" rx="0.75" fill="currentColor" />
          </svg>
        </button>
      </div>

      <FilterBar sections={usedSections} active={activeFilter} onChange={setActiveFilter} />

      {/* cards */}
      <div className="flex flex-col gap-[10px]">
        {sorted.map(item => (
          <Card
            key={item.id}
            item={item}
            onTap={id => { setSelectedId(id); setModalMode('detail') }}
            onRefill={handleRefill}
          />
        ))}
      </div>

      {/* add button */}
      <button
        className="mt-4 w-full h-14 rounded-[14px] border-[1.5px] border-dashed border-[#333] bg-transparent text-[#555] text-[15px] cursor-pointer transition-all hover:border-[#555] hover:text-[#888]"
        onClick={() => setModalMode('add')}
      >
        + add rhythm
      </button>

      {/* modals */}
      <Modal open={modalMode !== null} onClose={closeModal}>
        {modalMode === 'detail' && selectedItem && (
          <DetailModal
            item={selectedItem}
            onDone={() => { handleRefill(selectedItem.id); closeModal() }}
            onEdit={() => setModalMode('edit')}
            onDelete={() => rhythms.deleteRhythm(selectedItem.id)}
            onClose={closeModal}
          />
        )}
        {modalMode === 'edit' && selectedItem && (
          <RhythmForm
            initial={selectedItem}
            title="edit rhythm"
            submitLabel="save"
            onSubmit={data => {
              rhythms.updateRhythm(selectedItem.id, data)
              closeModal()
            }}
            onCancel={closeModal}
          />
        )}
        {modalMode === 'add' && (
          <RhythmForm
            title="new rhythm"
            submitLabel="add"
            onSubmit={data => {
              rhythms.addRhythm({ ...data, lastDone: Date.now() })
              closeModal()
            }}
            onCancel={closeModal}
          />
        )}
        {modalMode === 'sections' && (
          <SectionsModal
            sections={usedSections}
            active={activeFilter}
            onChange={setActiveFilter}
            onClose={closeModal}
          />
        )}
      </Modal>

      <UndoToast message={undoMessage} visible={undoVisible} onUndo={handleUndo} />
    </div>
  )
}
