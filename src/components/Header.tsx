'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Terminal, Zap, Menu, X, Github, Star, ChevronRight, Cpu } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [starCount] = useState('2.4k')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How it works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Docs', href: '#docs' },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/[0.06] shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/40 transition-all duration-200">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-white font-bold text-lg tracking-tight">
                  Model
                </span>
                <span className="text-emerald-400 font-bold text-lg tracking-tight">
                  Scan
                </span>
                <span className="hidden sm:inline-block ml-1 text-[10px] font-medium text-emerald-400/60 bg-emerald-400/10 border border-emerald-400/20 px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  CLI
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="relative px-3 py-2 text-sm text-zinc-400 hover:text-white transition-colors duration-150 rounded-md hover:bg-white/[0.04] group"
                >
                  {link.label}
                  <span className="absolute inset-x-3 bottom-1 h-px bg-emerald-400/0 group-hover:bg-emerald-400/40 transition-all duration-200" />
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              {/* GitHub Star */}
              <a
                href="https://github.com/modelscan/modelscan-cli"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 text-xs text-zinc-400 hover:text-white bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] hover:border-white/[0.15] rounded-lg transition-all duration-200 group"
              >
                <Github className="w-3.5 h-3.5" />
                <span className="font-medium">GitHub</span>
                <span className="flex items-center gap-1 pl-2 border-l border-white/[0.08]">
                  <Star className="w-3 h-3 text-yellow-400/80" />
                  <span className="text-yellow-400/80 font-medium">{starCount}</span>
                </span>
              </a>

              {/* Install CTA */}
              <div className="flex items-center gap-1 px-3 py-1.5 bg-zinc-900 border border-white/[0.08] rounded-lg">
                <span className="text-emerald-400 font-mono text-xs select-all">
                  pip install modelscan
                </span>
              </div>

              {/* Premium CTA */}
              <Link
                href="#pricing"
                className="flex items-center gap-1.5 px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-400/30 group"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Go Premium</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150" />
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/[0.08] transition-all duration-200"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Status Bar — subtle info bar below header */}
        {!isScrolled && (
          <div className="hidden lg:flex items-center justify-center gap-6 py-1.5 border-b border-white/[0.04] bg-black/20 backdrop-blur-sm">
            <StatusItem icon={<Cpu className="w-3 h-3 text-emerald-400/70" />} label="GPU scan" value="< 2s" />
            <div className="w-px h-3 bg-white/[0.08]" />
            <StatusItem icon={<span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />} label="HF models indexed" value="850k+" />
            <div className="w-px h-3 bg-white/[0.08]" />
            <StatusItem icon={<Zap className="w-3 h-3 text-yellow-400/70" />} label="Avg VRAM accuracy" value="94.2%" />
            <div className="w-px h-3 bg-white/[0.08]" />
            <StatusItem icon={<span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" style={{ animationDelay: '0.5s' }} />} label="API uptime" value="99.9%" />
          </div>
        )}
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-16 left-0 right-0 bg-[#0a0a0a] border-b border-white/[0.08] transition-all duration-300 ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <nav className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3 text-sm text-zinc-300 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all duration-150 group"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-zinc-600 group-hover:text-zinc-400 group-hover:translate-x-0.5 transition-all duration-150" />
              </Link>
            ))}
          </nav>

          <div className="px-4 pb-4 flex flex-col gap-3 border-t border-white/[0.06] pt-4">
            {/* Monospace install command */}
            <div className="flex items-center gap-2 px-4 py-3 bg-black/60 border border-white/[0.08] rounded-lg">
              <Terminal className="w-4 h-4 text-emerald-400/70 flex-shrink-0" />
              <code className="text-emerald-400 font-mono text-sm">
                pip install modelscan
              </code>
            </div>

            {/* GitHub */}
            <a
              href="https://github.com/modelscan/modelscan-cli"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 text-sm text-zinc-300 bg-white/[0.04] hover:bg-white/[0.07] border border-white/[0.08] rounded-lg transition-all duration-200"
            >
              <Github className="w-4 h-4" />
              <span>View on GitHub</span>
              <span className="flex items-center gap-1 ml-auto">
                <Star className="w-3.5 h-3.5 text-yellow-400/80" />
                <span className="text-yellow-400/80 text-xs font-medium">{starCount}</span>
              </span>
            </a>

            {/* Premium */}
            <Link
              href="#pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-emerald-500/20"
            >
              <Zap className="w-4 h-4" />
              <span>Go Premium — $15/mo</span>
            </Link>
          </div>

          {/* Mobile status indicators */}
          <div className="grid grid-cols-2 gap-2 px-4 pb-4">
            <div className="flex items-center gap-2 px-3 py-2 bg-white/[0.02] border border-white/[0.06] rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Models</div>
                <div className="text-xs font-semibold text-white">850k+</div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-white/[0.02] border border-white/[0.06] rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse flex-shrink-0" style={{ animationDelay: '0.5s' }} />
              <div>
                <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Accuracy</div>
                <div className="text-xs font-semibold text-white">94.2%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function StatusItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-1.5 text-[11px]">
      {icon}
      <span className="text-zinc-500">{label}:</span>
      <span className="text-zinc-300 font-medium">{value}</span>
    </div>
  )
}