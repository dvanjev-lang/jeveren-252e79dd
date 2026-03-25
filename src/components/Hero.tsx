'use client'

import { useState, useEffect, useRef } from 'react'
import { Terminal, Zap, ChevronRight, Cpu, MemoryStick, Download, Play, Copy, Check, ArrowRight, Sparkles, Shield, TrendingUp } from 'lucide-react'
import Link from 'next/link'

const terminalLines = [
  { delay: 0, text: '$ modelscout scan', type: 'command' },
  { delay: 600, text: '🔍 Scanning hardware...', type: 'info' },
  { delay: 1200, text: '✓ GPU: NVIDIA RTX 4070 (12GB VRAM)', type: 'success' },
  { delay: 1600, text: '✓ RAM: 32GB DDR5', type: 'success' },
  { delay: 2000, text: '✓ CPU: AMD Ryzen 9 7900X (12 cores)', type: 'success' },
  { delay: 2600, text: '📡 Querying Hugging Face model database...', type: 'info' },
  { delay: 3400, text: '✓ Found 847 compatible models', type: 'success' },
  { delay: 3800, text: '', type: 'spacer' },
  { delay: 3900, text: '┌─ TOP MODELS FOR YOUR HARDWARE ──────────────┐', type: 'table-header' },
  { delay: 4000, text: '│ llama-3.1-8b-instruct    8.5GB  ████████ 94 │', type: 'table-row' },
  { delay: 4200, text: '│ mistral-7b-v0.3          7.2GB  ████████ 91 │', type: 'table-row' },
  { delay: 4400, text: '│ phi-3-medium-4k          8.9GB  ███████  88 │', type: 'table-row' },
  { delay: 4600, text: '│ gemma-2-9b               9.1GB  ███████  85 │', type: 'table-row' },
  { delay: 4800, text: '│ qwen2-7b-instruct        7.8GB  ██████   82 │', type: 'table-row' },
  { delay: 5000, text: '└─────────────────────────────────────────────┘', type: 'table-footer' },
  { delay: 5200, text: '', type: 'spacer' },
  { delay: 5300, text: '💡 Run `modelscout pull llama-3.1-8b-instruct` to download', type: 'tip' },
]

const stats = [
  { value: '50K+', label: 'Models Indexed', icon: Sparkles },
  { value: '12GB', label: 'Avg VRAM Detected', icon: MemoryStick },
  { value: '99ms', label: 'Scan Speed', icon: Zap },
  { value: '10K+', label: 'Engineers Using', icon: Shield },
]

const installCommand = 'pip install modelscout'

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState<number[]>([])
  const [copied, setCopied] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const animationRef = useRef<NodeJS.Timeout[]>([])
  const terminalRef = useRef<HTMLDivElement>(null)

  const startAnimation = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setVisibleLines([])
    animationRef.current.forEach(clearTimeout)
    animationRef.current = []

    terminalLines.forEach((line, index) => {
      const timeout = setTimeout(() => {
        setVisibleLines(prev => [...prev, index])
        if (terminalRef.current) {
          terminalRef.current.scrollTop = terminalRef.current.scrollHeight
        }
        if (index === terminalLines.length - 1) {
          setIsAnimating(false)
        }
      }, line.delay)
      animationRef.current.push(timeout)
    })
  }

  useEffect(() => {
    startAnimation()
    return () => {
      animationRef.current.forEach(clearTimeout)
    }
  }, [])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const getLineStyle = (type: string) => {
    switch (type) {
      case 'command': return 'text-white font-bold'
      case 'success': return 'text-green-400'
      case 'info': return 'text-blue-400'
      case 'tip': return 'text-yellow-400'
      case 'table-header': return 'text-cyan-400 font-mono'
      case 'table-row': return 'text-green-300 font-mono'
      case 'table-footer': return 'text-cyan-400 font-mono'
      default: return 'text-zinc-500'
    }
  }

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-zinc-950">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#18181b_1px,transparent_1px),linear-gradient(to_bottom,#18181b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />

      {/* Green glow top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Green glow bottom-right */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-green-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        {/* Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            <span className="text-green-400 font-medium">Now with Hugging Face live database sync</span>
            <ArrowRight className="w-3.5 h-3.5 text-green-400" />
          </div>
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="space-y-8">
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                <span className="text-white">Know exactly</span>
                <br />
                <span className="text-white">which AI models</span>
                <br />
                <span className="relative">
                  <span className="text-green-400">your GPU can run</span>
                  <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 8" fill="none">
                    <path d="M1 5.5C50 2 150 2 299 5.5" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
                  </svg>
                </span>
              </h1>

              <p className="text-lg text-zinc-400 leading-relaxed max-w-lg">
                ModelScout scans your hardware specs, queries the Hugging Face model database, and gives you an instant ranked list of compatible models — with VRAM estimates and benchmark scores.
              </p>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { icon: Cpu, text: 'Auto hardware detection' },
                { icon: MemoryStick, text: 'VRAM estimation' },
                { icon: TrendingUp, text: 'Benchmark scores' },
                { icon: Download, text: '50K+ models indexed' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="inline-flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-1.5 text-sm text-zinc-300">
                  <Icon className="w-3.5 h-3.5 text-green-400" />
                  {text}
                </div>
              ))}
            </div>

            {/* Install command */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 group hover:border-green-500/30 transition-colors">
                <Terminal className="w-4 h-4 text-green-400 flex-shrink-0" />
                <code className="flex-1 text-green-400 font-mono text-sm">{installCommand}</code>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 transition-colors bg-zinc-800 hover:bg-zinc-700 rounded-md px-2.5 py-1.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-green-400" />
                      <span className="text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="#demo"
                  className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-xl px-6 py-3.5 transition-all duration-200 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] group"
                >
                  <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  Try the demo
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="#pricing"
                  className="flex-1 flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 font-semibold rounded-xl px-6 py-3.5 transition-all duration-200"
                >
                  View pricing
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <p className="text-xs text-zinc-600 text-center">
                Free CLI forever. No account needed. Python 3.8+
              </p>
            </div>
          </div>

          {/* Right: Terminal */}
          <div className="relative">
            {/* Glow behind terminal */}
            <div className="absolute inset-0 bg-green-500/5 rounded-2xl blur-2xl scale-110" />

            <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
              {/* Terminal top bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-zinc-950 border-b border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <Terminal className="w-3.5 h-3.5" />
                  <span className="font-mono">modelscout — bash</span>
                </div>
                <button
                  onClick={startAnimation}
                  disabled={isAnimating}
                  className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors disabled:opacity-40 flex items-center gap-1"
                >
                  <svg className={`w-3 h-3 ${isAnimating ? 'animate-spin' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                  replay
                </button>
              </div>

              {/* Terminal body */}
              <div
                ref={terminalRef}
                className="p-4 font-mono text-sm h-[380px] overflow-y-auto space-y-1 scroll-smooth"
                style={{ scrollbarWidth: 'thin', scrollbarColor: '#27272a transparent' }}
              >
                {terminalLines.map((line, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-300 ${
                      visibleLines.includes(index)
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-1'
                    } ${getLineStyle(line.type)}`}
                    style={{ minHeight: line.type === 'spacer' ? '0.75rem' : undefined }}
                  >
                    {line.text || '\u00A0'}
                  </div>
                ))}

                {/* Cursor */}
                {!isAnimating && visibleLines.length === terminalLines.length && (
                  <div className="flex items-center gap-1 text-white">
                    <span>$</span>
                    <span className="inline-block w-2 h-4 bg-green-400 animate-pulse ml-1" />