export interface Rhythm {
  id: number
  name: string
  rhythmDays: number
  lastDone: number
  dangerDays: number
  color: number
  section: string
}

export interface ColorDef {
  fill: string
  empty: string
  name: string
}

export type ModalMode = 'detail' | 'edit' | 'add' | 'sections' | null
