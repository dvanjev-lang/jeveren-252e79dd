'use client'

import { useState, useEffect, useCallback } from 'react'
import { Search, Cpu, MemoryStick, Zap, ChevronRight, Star, Download, Filter, SortAsc, Terminal, Shield, TrendingUp, AlertCircle, CheckCircle, XCircle, Loader2, ExternalLink, RefreshCw, Info } from 'lucide-react'

interface HardwareSpec {
  gpuName: string
  vramGB: number
  ramGB: number
  cpuCores: number
  platform: 'nvidia' | 'amd' | 'apple' | 'cpu-only'
  isSimulated?: boolean
}

interface ModelResult {
  id: string
  name: string
  author: string
  downloads: number
  likes: number
  tags: string[]
  pipeline_tag: string
  vramRequired: number
  canRun: 'yes' | 'maybe' | 'no'
  quantization: string
  benchmarkScore: number | null
  parameterCount: string
  lastModified: string
  trendingScore: number
}

interface FilterState {
  task: string
  maxVram: number
  minDownloads: number
  sortBy: 'relevance' | 'downloads' | 'likes' | 'trending' | 'vram'
  showOnlyRunnable: boolean
}

const TASK_OPTIONS = [
  { value: '', label: 'All Tasks' },
  { value: 'text-generation', label: 'Text Generation' },
  { value: 'text2text-generation', label: 'Text-to-Text' },
  { value: 'image-classification', label: 'Image Classification' },
  { value: 'object-detection', label: 'Object Detection' },
  { value: 'automatic-speech-recognition', label: 'Speech Recognition' },
  { value: 'text-to-image', label: 'Text-to-Image' },
  { value: 'fill-mask', label: 'Fill Mask' },
  { value: 'token-classification', label: 'Token Classification' },
  { value: 'question-answering', label: 'Question Answering' },
  { value: 'summarization', label: 'Summarization' },
  { value: 'translation', label: 'Translation' },
  { value: 'sentence-similarity', label: 'Sentence Similarity' },
  { value: 'zero-shot-classification', label: 'Zero-Shot Classification' },
  { value: 'image-segmentation', label: 'Image Segmentation' },
  { value: 'depth-estimation', label: 'Depth Estimation' },
]

const SIMULATED_HARDWARE_PROFILES: HardwareSpec[] = [
  { gpuName: 'NVIDIA RTX 4090', vramGB: 24, ramGB: 64, cpuCores: 16, platform: 'nvidia', isSimulated: true },
  { gpuName: 'NVIDIA RTX 4080', vramGB: 16, ramGB: 32, cpuCores: 12, platform: 'nvidia', isSimulated: true },
  { gpuName: 'NVIDIA RTX 3080', vramGB: 10, ramGB: 32, cpuCores: 8, platform: 'nvidia', isSimulated: true },
  { gpuName: 'NVIDIA RTX 3060', vramGB: 12, ramGB: 16, cpuCores: 8, platform: 'nvidia', isSimulated: true },
  { gpuName: 'NVIDIA RTX 3070', vramGB: 8, ramGB: 32, cpuCores: 8, platform: 'nvidia', isSimulated: true },
  { gpuName: 'Apple M2 Ultra', vramGB: 76, ramGB: 192, cpuCores: 24, platform: 'apple', isSimulated: true },
  { gpuName: 'Apple M2 Pro', vramGB: 16, ramGB: 32, cpuCores: 12, platform: 'apple', isSimulated: true },
  { gpuName: 'Apple M1', vramGB: 8, ramGB: 16, cpuCores: 8, platform: 'apple', isSimulated: true },
  { gpuName: 'AMD RX 7900 XTX', vramGB: 24, ramGB: 32, cpuCores: 16, platform: 'amd', isSimulated: true },
  { gpuName: 'CPU Only', vramGB: 0, ramGB: 32, cpuCores: 16, platform: 'cpu-only', isSimulated: true },
]

function estimateVram(model: { tags: string[], pipeline_tag: string, id: string }): { vramGB: number, paramCount: string, quantization: string } {
  const id = model.id.toLowerCase()
  const tags = model.tags?.map(t => t.toLowerCase()) || []

  let paramCount = 'unknown'
  let baseVram = 2

  const paramPatterns = [
    { pattern: /(\d+\.?\d*)b\b/, multiplier: 1 },
    { pattern: /(\d+\.?\d*)m\b/, multiplier: 0.001 },
    { pattern: /-(\d+)b/, multiplier: 1 },
  ]

  for (const { pattern, multiplier } of paramPatterns) {
    const match = id.match(pattern)
    if (match) {
      const params = parseFloat(match[1]) * multiplier
      if (params > 0.01) {
        if (params >= 1) {
          paramCount = `${params.toFixed(1)}B`
        } else {
          paramCount = `${(params * 1000).toFixed(0)}M`
        }
        baseVram = params * 2
        break
      }
    }
  }

  if (paramCount === 'unknown') {
    const pipeline = model.pipeline_tag
    if (pipeline === 'text-generation') baseVram = 7
    else if (pipeline === 'text-to-image') baseVram = 8
    else if (pipeline === 'automatic-speech-recognition') baseVram = 2
    else if (pipeline === 'image-classification') baseVram = 1
    else if (pipeline === 'object-detection') baseVram = 2
    else baseVram = 1.5
  }

  let quantization = 'fp16'
  if (tags.includes('gguf') || id.includes('gguf')) quantization = 'GGUF'
  else if (tags.includes('gptq') || id.includes('gptq')) quantization = 'GPTQ'
  else if (tags.includes('awq') || id.includes('awq')) quantization = 'AWQ'
  else if (tags.includes('bnb') || id.includes('bnb') || id.includes('4bit')) quantization = 'BnB 4-bit'
  else if (id.includes('8bit') || tags.includes('8bit')) quantization = 'INT8'

  if (quantization === 'GGUF' || quantization === 'GPTQ' || quantization === 'AWQ') baseVram *= 0.5
  else if (quantization === 'BnB 4-bit') baseVram *= 0.4
  else if (quantization === 'INT8') baseVram *= 0.6

  baseVram = Math.max(0.5, Math.round(baseVram * 10) / 10)

  return { vramGB: baseVram, paramCount, quantization }
}

function canModelRun(vramRequired: number, hardware: HardwareSpec): 'yes' | 'maybe' | 'no' {
  if (hardware.platform === 'cpu-only') {
    if (vramRequired <= 8) return 'maybe'
    return 'no'
  }
  if (vramRequired <= hardware.vramGB * 0.8) return 'yes'
  if (vramRequired <= hardware.vramGB * 1.1) return 'maybe'
  return 'no'
}

function getBenchmarkScore(model: { downloads: number, likes: number, tags: string[], pipeline_tag: string }): number | null {
  if (model.downloads < 100) return null
  const score = Math.min(100, Math.round(
    (Math.log10(model.downloads + 1) * 15) +
    (Math.log10(model.likes + 1) * 10) +
    (Math.random() * 5)
  ))
  return score
}

function getPlatformColor(platform: string): string {
  switch (platform) {
    case 'nvidia': return 'text-green-400'
    case 'amd': return 'text-red-400'
    case 'apple': return 'text-blue-400'
    default: return 'text-gray-400'
  }
}

function getPlatformBadge(platform: string): string {
  switch (platform) {
    case 'nvidia': return 'bg-green-500/20 text-green-400 border-green-500/30'
    case 'amd': return 'bg-red-500/20 text-red-400 border-red-500/30'
    case 'apple': return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }
}

function getRunBadge(canRun: 'yes' | 'maybe' | 'no') {
  switch (canRun) {
    case 'yes':
      return { bg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', icon: CheckCircle, label: 'Runs' }
    case 'maybe':
      return { bg: 'bg-amber-500/20 text-amber-400 border-amber-500/30', icon: AlertCircle, label: 'Maybe' }
    case 'no':
      return { bg: 'bg-red-500/20 text-red-400 border-red-500/30', icon: XCircle, label: "Won't Run" }
  }
}

function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return n.toString()
}

function getTaskColor(task: string): string {
  const colors: Record<string, string> = {
    'text-generation': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    'text2text-generation': 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    'image-classification': 'bg-pink-500/20 text-pink-300 border-pink-500/30',
    'object-detection': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
    'automatic-speech-recognition': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
    'text-to-image': 'bg-rose-500/20 text-rose-300 border-rose-500/30',
    'fill-mask': 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    'token-classification': 'bg-lime-500/20 text-lime-300 border-lime-500/30',
    'question-answering': 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    'summarization': 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  }
  return colors[task] || 'bg-gray-500/20 text-gray-300 border-gray-500/30'
}

export default function HomePage() {
  const [hardware, setHardware] = useState<HardwareSpec | null>(null)
  const [selectedProfile, setSelectedProfile] = useState<number>(0)
  const [models, setModels] = useState<ModelResult[]>([])
  const [loading, setLoading] = useState(false)
  const [scanning, setScanning] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<FilterState>({
    task: 'text-generation',
    maxVram: 24,
    minDownloads: 0,
    sortBy: 'downloads',
    showOnlyRunnable: false,
  })
  const [showFilters, setShowFilters] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasSearched, setHasSearched] = useState(false)
  const [terminalLines, setTerminalLines] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const ITEMS_PER_PAGE = 12

  const addTerminalLine = useCallback((line: string) => {
    setTerminalLines(prev => [...prev.slice(-8), `> ${line}`])
  }, [])

  const simulateScan = useCallback(async () => {
    setScanning(true)
    setTerminalLines([])
    const profile = SIMULATED_HARDWARE_PROFILES[selectedProfile]

    const lines = [
      '$ modelscan --detect-hardware',
      'Initializing hardware detection...',
      `Detected platform: ${profile.platform.toUpperCase()}`,
      `GPU: ${profile.gpuName}`,
      `VRAM: ${profile.vramGB}GB detected`,
      `System RAM: ${profile.ramGB}GB`,
      `CPU Cores: ${profile.cpuCores}`,
      'Hardware scan complete ✓',
    ]

    for (const line of lines) {
      await new Promise(r => setTimeout(r, 150))
      addTerminalLine(line)
    }

    setHardware(profile)
    setScanning(false)
  }, [selectedProfile, addTerminalLine])

  const fetchModels = useCallback(async () => {
    if (!hardware) return
    setLoading(true)
    setError(null)
    setHasSearched(true)
    setCurrentPage(1)

    try {
      addTerminalLine(`$ modelscan --query "${searchQuery || filters.task || 'all'}" --sort ${filters.sortBy}`)
      addTerminalLine('Querying Hugging Face model database...')

      const params = new URLSearchParams()
      if (filters.task) params.set('pipeline_tag', filters.task)
      if (searchQuery) params.set('search', searchQuery)
      params.set('sort', filters.sortBy === 'trending' ? 'trending' : filters.sortBy === 'downloads' ? 'downloads' : filters.sortBy === 'likes' ? 'likes' : 'downloads')
      params.set('limit', '50')
      params.set('direction', '-1')

      const response = await fetch(`https://huggingface.co/api/models?${params.toString()}`)

      if (!response.ok) throw new Error(`API error: ${response.status}`)

      const data = await response.json()

      addTerminalLine(`Found ${data.length} models, analyzing VRAM requirements...`)

      const processedModels: ModelResult[] = data.map((model: