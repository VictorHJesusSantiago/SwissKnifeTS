import type { LogEntry } from '../types'

export interface LogDashboard {
  id: string
  name: string
  query: string
  regex: string
  level: string
  tagFilter: string
  createdAt: number
}

export const logLevelOrder: LogEntry['level'][] = ['ERROR', 'WARN', 'INFO', 'DEBUG']

export const logLevelColors: Record<LogEntry['level'], string> = {
  ERROR: '#ef6a6a',
  WARN: '#e7c873',
  INFO: '#6ce5c4',
  DEBUG: '#7fa8e0',
}

export function simulateLogAgeDays(id: number): number {
  const hash = Math.abs((id * 2654435761) % 2 ** 31)
  return hash % 45
}
