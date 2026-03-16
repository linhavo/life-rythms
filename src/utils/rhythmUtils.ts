import type { Rhythm, ColorDef } from '../types/rhythm'

export const COLORS: ColorDef[] = [
  { fill: '#E87E1A', empty: '#7A3E08', name: 'orange' },
  { fill: '#2AA876', empty: '#0F4D35', name: 'teal' },
  { fill: '#4A90D9', empty: '#1A3F6F', name: 'blue' },
  { fill: '#C45FA0', empty: '#5A1F48', name: 'pink' },
  { fill: '#8B6FD4', empty: '#3D2A7A', name: 'purple' },
]

export const SECTIONS = ['Personal', 'Health', 'Home', 'Work', 'Family']

export function getPct(item: Rhythm): number {
  const elapsed = (Date.now() - item.lastDone) / 86400000
  return Math.max(0, Math.min(1, 1 - elapsed / item.rhythmDays))
}

export function getTimeLeft(item: Rhythm): string {
  const daysLeft = item.rhythmDays - (Date.now() - item.lastDone) / 86400000
  if (daysLeft <= 0) return 'ready'
  if (daysLeft < 1) return 'today'
  if (daysLeft < 2) return '1 day left'
  if (daysLeft < 14) return `${Math.round(daysLeft)} days left`
  if (daysLeft < 60) return `${Math.round(daysLeft / 7)} weeks left`
  if (daysLeft < 400) return `${(daysLeft / 30).toFixed(1)} months left`
  return `${(daysLeft / 365).toFixed(1)} years left`
}

export function isDanger(item: Rhythm): boolean {
  const daysLeft = item.rhythmDays - (Date.now() - item.lastDone) / 86400000
  return daysLeft <= item.dangerDays
}
