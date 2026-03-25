import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i]
}

export function formatVRAM(gb: number): string {
  if (gb < 1) return `${Math.round(gb * 1024)}MB`
  return `${gb.toFixed(1)}GB`
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000_000) return `${(num / 1_000_000_000).toFixed(1)}B`
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return num.toString()
}

export function formatDownloads(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M downloads`
  if (count >= 1_000) return `${(count / 1_000).toFixed(0)}K downloads`
  return `${count} downloads`
}

export function formatRelativeTime(date: Date | string): string {
  const now = new Date()
  const then = typeof date === 'string' ? new Date(date) : date
  const diffMs = now.getTime() - then.getTime()
  const diffSecs = Math.floor(diffMs / 1000)
  const diffMins = Math.floor(diffSecs / 60)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)
  const diffMonths = Math.floor(diffDays / 30)
  const diffYears = Math.floor(diffDays / 365)

  if (diffSecs < 60) return 'just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 30) return `${diffDays}d ago`
  if (diffMonths < 12) return `${diffMonths}mo ago`
  return `${diffYears}y ago`
}

export function estimateVRAMUsage(
  parametersBillion: number,
  quantization: 'fp32' | 'fp16' | 'int8' | 'int4' | 'gguf_q4' | 'gguf_q8' = 'fp16'
): number {
  const bytesPerParam: Record<string, number> = {
    fp32: 4,
    fp16: 2,
    int8: 1,
    int4: 0.5,
    gguf_q4: 0.5,
    gguf_q8: 1,
  }
  const bytes = parametersBillion * 1_000_000_000 * (bytesPerParam[quantization] || 2)
  const overhead = 1.2
  return (bytes * overhead) / (1024 * 1024 * 1024)
}

export function canRunOnVRAM(
  modelVRAMGb: number,
  availableVRAMGb: number,
  tolerance = 0.9
): boolean {
  return modelVRAMGb <= availableVRAMGb * tolerance
}

export function getCompatibilityScore(
  modelVRAMGb: number,
  availableVRAMGb: number
): 'perfect' | 'good' | 'tight' | 'incompatible' {
  const ratio = modelVRAMGb / availableVRAMGb
  if (ratio <= 0.6) return 'perfect'
  if (ratio <= 0.8) return 'good'
  if (ratio <= 1.0) return 'tight'
  return 'incompatible'
}

export function getCompatibilityColor(
  score: 'perfect' | 'good' | 'tight' | 'incompatible'
): string {
  const colors: Record<string, string> = {
    perfect: 'text-green-400',
    good: 'text-blue-400',
    tight: 'text-yellow-400',
    incompatible: 'text-red-400',
  }
  return colors[score] || 'text-gray-400'
}

export function getCompatibilityBadgeColor(
  score: 'perfect' | 'good' | 'tight' | 'incompatible'
): string {
  const colors: Record<string, string> = {
    perfect: 'bg-green-500/10 text-green-400 border-green-500/20',
    good: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    tight: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    incompatible: 'bg-red-500/10 text-red-400 border-red-500/20',
  }
  return colors[score] || 'bg-gray-500/10 text-gray-400 border-gray-500/20'
}

export function parseModelSize(modelId: string): number | null {
  const patterns = [
    /(\d+(?:\.\d+)?)b(?:\s|$|-)/i,
    /(\d+(?:\.\d+)?)-?b(?:illion)?(?:\s|$|-)/i,
    /-(\d+(?:\.\d+)?)b(?:\s|$|-)/i,
  ]
  for (const pattern of patterns) {
    const match = modelId.match(pattern)
    if (match) return parseFloat(match[1])
  }
  return null
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - 3) + '...'
}

export function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase()
}

export function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator === 'undefined') return Promise.resolve(false)
  return navigator.clipboard
    .writeText(text)
    .then(() => true)
    .catch(() => false)
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

export function throttle<T extends (...args: unknown[]) => unknown>(
  fn: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      fn(...args)
      inThrottle = true
      setTimeout(() => { inThrottle = false }, limit)
    }
  }
}

export function groupBy<T>(
  array: T[],
  keyFn: (item: T) => string
): Record<string, T[]> {
  return array.reduce((groups, item) => {
    const key = keyFn(item)
    return {
      ...groups,
      [key]: [...(groups[key] || []), item],
    }
  }, {} as Record<string, T[]>)
}

export function sortBy<T>(
  array: T[],
  keyFn: (item: T) => number | string,
  direction: 'asc' | 'desc' = 'asc'
): T[] {
  return [...array].sort((a, b) => {
    const aVal = keyFn(a)
    const bVal = keyFn(b)
    const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0
    return direction === 'asc' ? comparison : -comparison
  })
}

export function uniqueBy<T>(array: T[], keyFn: (item: T) => string | number): T[] {
  const seen = new Set<string | number>()
  return array.filter((item) => {
    const key = keyFn(item)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function range(start: number, end: number, step = 1): number[] {
  const result: number[] = []
  for (let i = start; i < end; i += step) {
    result.push(i)
  }
  return result
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t
}

export function generateInstallCommand(
  modelId: string,
  framework: 'ollama' | 'huggingface' | 'llamacpp' = 'ollama'
): string {
  const commands: Record<string, string> = {
    ollama: `ollama run ${modelId.split('/').pop()?.toLowerCase() || modelId}`,
    huggingface: `huggingface-cli download ${modelId}`,
    llamacpp: `./llama.cpp/main -m ${modelId.split('/').pop()}.gguf`,
  }
  return commands[framework] || commands.ollama
}

export function getModelCategory(tags: string[]): string {
  const tagSet = new Set(tags.map((t) => t.toLowerCase()))
  if (tagSet.has('text-generation') || tagSet.has('causal-lm')) return 'LLM'
  if (tagSet.has('text2image') || tagSet.has('image-generation')) return 'Image Gen'
  if (tagSet.has('automatic-speech-recognition')) return 'Speech'
  if (tagSet.has('text-classification')) return 'Classifier'
  if (tagSet.has('translation')) return 'Translation'
  if (tagSet.has('summarization')) return 'Summarization'
  if (tagSet.has('question-answering')) return 'QA'
  if (tagSet.has('embedding') || tagSet.has('sentence-similarity')) return 'Embedding'
  if (tagSet.has('code') || tagSet.has('code-generation')) return 'Code'
  return 'General'
}

export function getBenchmarkGrade(score: number): string {
  if (score >= 90) return 'S'
  if (score >= 80) return 'A'
  if (score >= 70) return 'B'
  if (score >= 60) return 'C'
  if (score >= 50) return 'D'
  return 'F'
}

export function getBenchmarkColor(score: number): string {
  if (score >= 80) return 'text-green-400'
  if (score >= 60) return 'text-blue-400'
  if (score >= 40) return 'text-yellow-400'
  return 'text-red-400'
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function generateId(prefix = ''): string {
  const random = Math.random().toString(36).substring(2, 9)
  const timestamp = Date.now().toString(36)
  return prefix ? `${prefix}_${timestamp}${random}` : `${timestamp}${random}`
}

export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T
  } catch {
    return fallback
  }
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message
  if (typeof error === 'string') return error
  return 'An unexpected error occurred'
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function isBrowser(): boolean {
  return typeof window !== 'undefined'
}

export function getBaseUrl(): string {
  if (typeof window !== 'undefined') return window.location.origin
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`
  return `http://localhost:${process.env.PORT || 3000}`
}