'use client'

import { useState, useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import {
  Database, Brain, Target, TrendingUp, BarChart3, Settings, Zap, LineChart,
  Users, BookOpen, GraduationCap, Layers, ArrowRight, ChevronDown, Sparkles,
  Globe, Award, MessageSquare, Scale, Building2, FileSpreadsheet, Cpu,
  Network, Gauge, CheckCircle2, Lightbulb, Rocket, MapPin, Menu, X,
  Play, Pause, RotateCcw, Download, Send, DollarSign, ShoppingCart,
  Factory, PieChart, Activity, TrendingDown, AlertTriangle, Eye,
  MousePointer, Click, Move, Clock, Calendar, Filter, Search
} from 'lucide-react'

// Types
interface PerformanceData {
  month: string
  actual: number
  predicted: number
  target: number
}

interface KPI {
  name: string
  value: number
  target: number
  unit: string
  trend: 'up' | 'down' | 'stable'
}

// Utility hook for intersection observer
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [threshold])

  return { ref, isInView }
}

// Animated counter hook
function useCounter(end: number, duration: number = 2000, start: boolean = false) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [end, duration, start])

  return count
}

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Le Paradoxe', href: '#paradox' },
    { label: 'Framework', href: '#framework' },
    { label: 'Démos', href: '#demos' },
    { label: 'Écosystème', href: '#ecosystem' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-bold text-white">AMIHARBI</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-slate-300 hover:text-amber-400 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
              Démo Gratuite
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-md py-4">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left px-4 py-2 text-slate-300 hover:text-amber-400 hover:bg-slate-800"
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 pt-4">
              <Button className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                Démo Gratuite
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Hero Section with Interactive Elements
function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToDemo = () => {
    const element = document.querySelector('#demos')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Animated background */}
      <div 
        className="absolute inset-0 overflow-hidden"
        style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(245,158,11,0.1),transparent_50%)]" />
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-amber-500/30"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-amber-500/60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-16">
        <Badge variant="outline" className="mb-6 text-amber-400 border-amber-500/50 bg-amber-500/10 px-4 py-2 animate-pulse">
          <Sparkles className="w-4 h-4 mr-2" />
          Framework Innovant de Gestion de la Performance
        </Badge>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tight animate-fade-in">
          <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent drop-shadow-lg">
            AMIHARBI
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 mb-4 font-light">
          Data Science & Artificial Intelligence
        </p>
        <p className="text-lg md:text-xl text-amber-400 mb-8">
          for Performance Management
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button 
            size="lg" 
            className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8 group"
            onClick={scrollToDemo}
          >
            <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
            Voir les Démos
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                <BookOpen className="w-5 h-5 mr-2" />
                Guide Interactif
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Guide Interactif AMIHARBI</DialogTitle>
                <DialogDescription>
                  Découvrez comment utiliser le framework en 4 étapes simples
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                {[
                  { step: 1, title: 'Acquisition', desc: 'Connectez vos sources de données' },
                  { step: 2, title: 'Analyse', desc: 'Laissez l\'IA analyser vos performances' },
                  { step: 3, title: 'Recommandation', desc: 'Recevez des suggestions personnalisées' },
                  { step: 4, title: 'Décision', desc: 'Prenez des décisions éclairées' },
                ].map((item) => (
                  <div key={item.step} className="flex items-center gap-4 p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer">
                    <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-slate-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Interactive Pillars */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            { icon: Database, label: 'Data Science', desc: 'Analyse avancée des données', color: 'from-blue-500 to-blue-600' },
            { icon: Brain, label: 'Intelligence Artificielle', desc: 'Prédictions intelligentes', color: 'from-purple-500 to-purple-600' },
            { icon: Gauge, label: 'Contrôle de Gestion', desc: 'Pilotage de la performance', color: 'from-teal-500 to-teal-600' }
          ].map((pillar, i) => (
            <Card 
              key={i} 
              className="bg-slate-800/50 border-slate-700 hover:border-amber-500/50 transition-all hover:scale-105 cursor-pointer group"
            >
              <CardContent className="p-6 text-center">
                <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <pillar.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-white mb-1">{pillar.label}</h3>
                <p className="text-sm text-slate-400">{pillar.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-amber-500/60" />
        </div>
      </div>
    </section>
  )
}

// Interactive Data Paradox Section
function DataParadoxSection() {
  const { ref, isInView } = useInView()
  const [activeDataPoint, setActiveDataPoint] = useState<number | null>(null)

  const dataTypes = [
    { icon: DollarSign, label: 'Données financières', amount: '2.5M', color: 'text-green-400', bg: 'bg-green-500/20' },
    { icon: Users, label: 'Données clients', amount: '150K', color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { icon: Factory, label: 'Données opérationnelles', amount: '890K', color: 'text-purple-400', bg: 'bg-purple-500/20' }
  ]

  const limitations = [
    { icon: Clock, label: 'Approche rétrospective', impact: '-45%', color: 'text-red-400' },
    { icon: Database, label: 'Faible exploitation des données', impact: '23%', color: 'text-orange-400' },
    { icon: TrendingDown, label: 'Faible capacité prédictive', impact: '-60%', color: 'text-red-400' }
  ]

  return (
    <section id="paradox" ref={ref} className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Le Constat</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Le Paradoxe de la Donnée
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Malgré l&apos;abondance de données, leur utilisation dans la prise de décision reste limitée
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Left - Data Abundance with Animation */}
          <Card className={`border-2 border-slate-200 hover:border-blue-300 transition-all duration-500 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-blue-600">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Database className="w-6 h-6" />
                </div>
                L&apos;Abondance des Données
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* Animated Funnel */}
              <div className="relative h-48 flex items-center justify-center mb-6">
                <div className="relative">
                  {[100, 80, 60, 40].map((width, i) => (
                    <div
                      key={i}
                      className={`h-8 bg-blue-500/${(i + 2) * 10} rounded-sm transition-all duration-300 hover:bg-blue-500/${(i + 3) * 10} cursor-pointer`}
                      style={{ width: `${width}px`, marginLeft: `${(100 - width) / 2}px` }}
                      onMouseEnter={() => setActiveDataPoint(i)}
                      onMouseLeave={() => setActiveDataPoint(null)}
                    />
                  ))}
                  <div className="w-12 h-12 bg-blue-600 rounded-b-lg mx-auto mt-1 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white animate-pulse" />
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                {dataTypes.map((item, i) => (
                  <div 
                    key={i} 
                    className={`flex items-center justify-between p-3 rounded-lg ${item.bg} hover:scale-102 transition-all cursor-pointer`}
                    onMouseEnter={() => setActiveDataPoint(i)}
                    onMouseLeave={() => setActiveDataPoint(null)}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                      <span className="text-slate-700">{item.label}</span>
                    </div>
                    <span className={`font-bold ${item.color}`}>{item.amount}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Right - Limitations */}
          <Card className={`border-2 border-slate-200 hover:border-red-300 transition-all duration-500 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-red-600">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                Les Limites du Contrôle Traditionnel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative h-48 flex items-center justify-center mb-6">
                <div className="relative w-40 h-40 border-4 border-slate-300 rounded-lg flex items-center justify-center bg-slate-50">
                  <div className="text-center">
                    <PieChart className="w-12 h-12 text-slate-400 mx-auto mb-2" />
                    <span className="text-sm text-slate-500">Exploitation</span>
                    <span className="block text-2xl font-bold text-red-500">23%</span>
                  </div>
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-6 h-12 bg-red-400/30 rounded-b-lg" />
                </div>
              </div>
              
              <div className="space-y-3">
                {limitations.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-red-50 hover:bg-red-100 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                      <span className="text-slate-700">{item.label}</span>
                    </div>
                    <span className={`font-bold ${item.color}`}>{item.impact}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Quote */}
        <div className="bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-8 text-center relative overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
          <p className="text-xl text-white font-medium relative z-10">
            &quot;La plupart des entreprises exploitent encore peu ces données dans leurs processus décisionnels.&quot;
          </p>
          <div className="mt-4 flex justify-center gap-4">
            <Badge className="bg-white/20 text-white hover:bg-white/30">Statistiques en temps réel</Badge>
            <Badge className="bg-white/20 text-white hover:bg-white/30">ROI +340%</Badge>
          </div>
        </div>
      </div>
    </section>
  )
}

// Interactive Venn Diagram Section
function DecisionSynthesisSection() {
  const [activeCircle, setActiveCircle] = useState<string | null>(null)
  const { ref, isInView } = useInView()

  const circles = [
    { id: 'data', label: 'Data Science', color: 'blue', position: 'top-0 left-1/2 -translate-x-1/2', description: 'Analyse et modélisation des données complexes' },
    { id: 'ai', label: 'Intelligence Artificielle', color: 'purple', position: 'bottom-4 left-4', description: 'Algorithmes prédictifs et machine learning' },
    { id: 'control', label: 'Contrôle de Gestion', color: 'teal', position: 'bottom-4 right-4', description: 'Pilotage et gestion de la performance' }
  ]

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">La Solution</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            La Synthèse Décisionnelle
          </h2>
          <p className="text-slate-600">Survolez chaque cercle pour découvrir les détails</p>
        </div>

        <div ref={ref} className={`flex flex-col lg:flex-row items-center justify-center gap-12 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          {/* Interactive Venn Diagram */}
          <div className="relative w-96 h-96 flex-shrink-0">
            {circles.map((circle) => (
              <div
                key={circle.id}
                className={`absolute w-56 h-56 rounded-full border-4 cursor-pointer transition-all duration-300 ${
                  circle.color === 'blue' ? 'border-blue-500 bg-blue-500/10' :
                  circle.color === 'purple' ? 'border-purple-500 bg-purple-500/10' :
                  'border-teal-500 bg-teal-500/10'
                } ${activeCircle === circle.id ? 'scale-110 shadow-xl' : 'hover:scale-105'}`}
                style={{
                  ...(circle.position.includes('top') ? { top: 0, left: '50%', transform: `translateX(-50%) ${activeCircle === circle.id ? 'scale(1.1)' : ''}` } : {}),
                  ...(circle.position.includes('bottom-left') ? { bottom: '1rem', left: '1rem' } : {}),
                  ...(circle.position.includes('bottom-right') ? { bottom: '1rem', right: '1rem' } : {})
                }}
                onMouseEnter={() => setActiveCircle(circle.id)}
                onMouseLeave={() => setActiveCircle(null)}
              >
                <div className="absolute inset-0 flex items-start justify-center pt-8">
                  <span className={`font-semibold ${
                    circle.color === 'blue' ? 'text-blue-600' :
                    circle.color === 'purple' ? 'text-purple-600' :
                    'text-teal-600'
                  }`}>{circle.label}</span>
                </div>
              </div>
            ))}
            
            {/* Center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform z-10">
              <span className="font-bold text-white text-sm text-center px-2">Méthode AMIHARBI</span>
            </div>
          </div>

          {/* Description Panel */}
          <div className="max-w-md">
            <Card className="border-2 border-amber-200 bg-white">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {activeCircle ? circles.find(c => c.id === activeCircle)?.label : 'La Méthode AMIHARBI'}
                  </h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {activeCircle 
                    ? circles.find(c => c.id === activeCircle)?.description
                    : 'La méthode AMIHARBI propose un framework inédit pour fusionner l\'analytique avancée et le pilotage de la performance.'}
                </p>
                {!activeCircle && (
                  <div className="mt-6 p-4 bg-amber-50 rounded-lg">
                    <p className="text-sm text-amber-700 font-medium">
                      👆 Survolez les cercles pour explorer chaque domaine
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

// Interactive Demo Section with Real Applications
function InteractiveDemoSection() {
  const [selectedDemo, setSelectedDemo] = useState('finance')
  const [isRunning, setIsRunning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<any>(null)

  const demos = {
    finance: {
      title: 'Simulation Financière',
      icon: DollarSign,
      description: 'Prévision des revenus et analyse de rentabilité',
      color: 'from-green-500 to-green-600',
      simulate: () => ({
        revenue: Math.floor(Math.random() * 500000 + 1000000),
        growth: Math.floor(Math.random() * 20 + 5),
        risk: Math.floor(Math.random() * 30 + 10),
        recommendation: ['Investir dans la R&D', 'Optimiser les coûts', 'Étendre le marché'][Math.floor(Math.random() * 3)]
      })
    },
    marketing: {
      title: 'Analyse Marketing',
      icon: Target,
      description: 'Segmentation client et prévision des ventes',
      color: 'from-purple-500 to-purple-600',
      simulate: () => ({
        customers: Math.floor(Math.random() * 50000 + 10000),
        conversion: Math.floor(Math.random() * 15 + 5),
        retention: Math.floor(Math.random() * 40 + 40),
        recommendation: ['Campagne ciblée', 'Programme fidélité', 'Offre personnalisée'][Math.floor(Math.random() * 3)]
      })
    },
    production: {
      title: 'Optimisation Production',
      icon: Factory,
      description: 'Efficacité opérationnelle et maintenance prédictive',
      color: 'from-orange-500 to-orange-600',
      simulate: () => ({
        efficiency: Math.floor(Math.random() * 20 + 75),
        downtime: Math.floor(Math.random() * 10 + 2),
        quality: Math.floor(Math.random() * 5 + 95),
        recommendation: ['Maintenance préventive', 'Formation équipe', 'Nouveaux équipements'][Math.floor(Math.random() * 3)]
      })
    }
  }

  const runSimulation = () => {
    setIsRunning(true)
    setProgress(0)
    setResults(null)

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsRunning(false)
          setResults(demos[selectedDemo].simulate())
          return 100
        }
        return prev + 2
      })
    }, 50)
  }

  const currentDemo = demos[selectedDemo]

  return (
    <section id="demos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Applications Réelles</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Démos Interactives
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explorez des cas d&apos;usage concrets du framework AMIHARBI
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Demo Selector */}
          <Card className="border-2 border-slate-200">
            <CardHeader>
              <CardTitle>Choisissez un Domaine</CardTitle>
              <CardDescription>Sélectionnez un cas d&apos;usage pour voir le framework en action</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(demos).map(([key, demo]) => (
                <div
                  key={key}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedDemo === key 
                      ? 'border-amber-500 bg-amber-50' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                  onClick={() => {
                    setSelectedDemo(key)
                    setResults(null)
                    setProgress(0)
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${demo.color} flex items-center justify-center`}>
                      <demo.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{demo.title}</h4>
                      <p className="text-sm text-slate-500">{demo.description}</p>
                    </div>
                  </div>
                </div>
              ))}

              <Button 
                className={`w-full mt-4 bg-gradient-to-r ${currentDemo.color} text-white font-semibold`}
                onClick={runSimulation}
                disabled={isRunning}
              >
                {isRunning ? (
                  <>
                    <Activity className="w-5 h-5 mr-2 animate-spin" />
                    Analyse en cours...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Lancer la Simulation IA
                  </>
                )}
              </Button>

              {isRunning && (
                <div className="space-y-2">
                  <Progress value={progress} className="h-2" />
                  <p className="text-sm text-slate-500 text-center">
                    {progress < 30 && 'Acquisition des données...'}
                    {progress >= 30 && progress < 60 && 'Modélisation en cours...'}
                    {progress >= 60 && progress < 90 && 'Analyse prédictive...'}
                    {progress >= 90 && 'Génération des recommandations...'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Display */}
          <Card className={`border-2 ${results ? 'border-green-500' : 'border-slate-200'}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {results ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    Résultats de l&apos;Analyse
                  </>
                ) : (
                  <>
                    <BarChart3 className="w-5 h-5 text-slate-400" />
                    Résultats
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {results ? (
                <div className="space-y-6">
                  {/* KPIs Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(results).filter(([key]) => key !== 'recommendation').map(([key, value]) => (
                      <div key={key} className="p-4 bg-slate-50 rounded-lg">
                        <p className="text-sm text-slate-500 capitalize">{key}</p>
                        <p className="text-2xl font-bold text-slate-900">
                          {typeof value === 'number' ? (key.includes('growth') || key.includes('conversion') || key.includes('efficiency') || key.includes('quality') || key.includes('retention') ? `${value}%` : key.includes('risk') || key.includes('downtime') ? `${value}%` : `$${value.toLocaleString()}`) : value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Recommendation */}
                  <div className="p-4 bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg border border-amber-200">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-5 h-5 text-amber-500" />
                      <span className="font-semibold text-amber-700">Recommandation IA</span>
                    </div>
                    <p className="text-amber-800">{results.recommendation}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={runSimulation}>
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Relancer
                    </Button>
                    <Button className="flex-1 bg-amber-500 hover:bg-amber-600 text-slate-900">
                      <Download className="w-4 h-4 mr-2" />
                      Exporter
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-slate-400">
                  <div className="text-center">
                    <BarChart3 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Lancez une simulation pour voir les résultats</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// Interactive Pipeline with Progress Animation
function ValueCreationPipeline() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const { ref, isInView } = useInView()

  const pipelineSteps = [
    { icon: Database, label: 'Acquisition', description: 'Collecte automatique des données', color: 'from-slate-400 to-slate-600', details: 'Connectez toutes vos sources de données: ERP, CRM, Excel, APIs...' },
    { icon: Network, label: 'Modélisation', description: 'Création des modèles', color: 'from-slate-500 to-slate-700', details: 'Construction de modèles prédictifs personnalisés' },
    { icon: LineChart, label: 'Analyse', description: 'Analyse des données', color: 'from-slate-600 to-slate-800', details: 'Identification des patterns et tendances' },
    { icon: Brain, label: 'IA', description: 'Intelligence Artificielle', color: 'from-slate-700 to-slate-900', details: 'Algorithmes de machine learning avancés' },
    { icon: MessageSquare, label: 'Recommandation', description: 'Suggestions IA', color: 'from-amber-400 to-amber-500', details: 'Recommandations personnalisées et actionnables' },
    { icon: Scale, label: 'Décision', description: 'Prise de décision', color: 'from-amber-500 to-amber-600', details: 'Tableaux de bord interactifs pour décideurs' },
    { icon: TrendingUp, label: 'Performance', description: 'Mesure des résultats', color: 'from-amber-600 to-amber-700', details: 'Suivi en temps réel et optimisation continue' }
  ]

  const runPipeline = () => {
    setIsAnimating(true)
    setCurrentStep(0)
    
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= pipelineSteps.length - 1) {
          clearInterval(interval)
          setIsAnimating(false)
          return prev
        }
        return prev + 1
      })
    }, 800)
  }

  return (
    <section id="framework" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Le Processus</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Le Pipeline de Création de Valeur
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Un processus en 7 étapes pour transformer les données en performance
          </p>
        </div>

        <div ref={ref} className="space-y-8">
          {/* Pipeline Controls */}
          <div className="flex justify-center gap-4 mb-8">
            <Button 
              onClick={runPipeline} 
              disabled={isAnimating}
              className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold"
            >
              {isAnimating ? (
                <>
                  <Activity className="w-5 h-5 mr-2 animate-pulse" />
                  Pipeline en cours...
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2" />
                  Animer le Pipeline
                </>
              )}
            </Button>
            <Button 
              variant="outline" 
              onClick={() => { setCurrentStep(0); setIsAnimating(false); }}
              disabled={isAnimating}
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Réinitialiser
            </Button>
          </div>

          {/* Pipeline Steps */}
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 hidden lg:block">
              <div 
                className="h-full bg-gradient-to-r from-slate-500 via-slate-700 to-amber-500 transition-all duration-500"
                style={{ width: `${(currentStep / (pipelineSteps.length - 1)) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {pipelineSteps.map((step, index) => (
                <Card
                  key={index}
                  className={`relative cursor-pointer transition-all duration-300 ${
                    index <= currentStep 
                      ? 'border-amber-500 shadow-lg scale-105' 
                      : 'border-slate-200 opacity-60'
                  }`}
                  onClick={() => setCurrentStep(index)}
                >
                  <CardContent className="p-4 text-center">
                    <div className={`w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-3 transition-transform ${
                      index === currentStep ? 'scale-110 animate-pulse' : ''
                    }`}>
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-slate-900 text-sm">{step.label}</h4>
                    <p className="text-xs text-slate-500 mt-1">{step.description}</p>
                    
                    {/* Step Number */}
                    <div className={`absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      index <= currentStep ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      {index + 1}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Step Details */}
          <Card className="max-w-2xl mx-auto border-2 border-amber-200">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${pipelineSteps[currentStep].color} flex items-center justify-center`}>
                  {(() => {
                    const IconComponent = pipelineSteps[currentStep].icon
                    return <IconComponent className="w-7 h-7 text-white" />
                  })()}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Étape {currentStep + 1}: {pipelineSteps[currentStep].label}
                  </h3>
                  <p className="text-slate-600">{pipelineSteps[currentStep].description}</p>
                </div>
              </div>
              <p className="text-slate-600">{pipelineSteps[currentStep].details}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// Interactive Framework Section
function FrameworkAnatomySection() {
  const [flippedCard, setFlippedCard] = useState<number | null>(null)
  const { ref, isInView } = useInView()

  const frameworkComponents = [
    { letter: 'A', title: 'Acquisition', description: 'Collecte et intégration des données', icon: Database, examples: ['APIs connectées', 'Data lakes', 'ETL automatisé'] },
    { letter: 'M', title: 'Modélisation', description: 'Construction des modèles analytiques', icon: Network, examples: ['Régression', 'Classification', 'Clustering'] },
    { letter: 'I', title: 'Intelligence Analytique', description: 'Analyse avancée des données', icon: Brain, examples: ['NLP', 'Computer Vision', 'Anomaly Detection'] },
    { letter: 'H', title: 'Hybridation', description: 'Intégration des approches', icon: Layers, examples: ['Human-in-the-loop', 'Systèmes hybrides', 'Décision augmentée'] },
    { letter: 'A', title: 'Analyse Prédictive', description: 'Prévisions et projections', icon: LineChart, examples: ['Forecasting', 'Scenario planning', 'Risk modeling'] },
    { letter: 'R', title: 'Recommandation', description: 'Suggestions basées sur l\'IA', icon: Lightbulb, examples: ['Next best action', 'Optimisation', 'Alertes intelligentes'] },
    { letter: 'B', title: 'Business Decision', description: 'Décisions stratégiques', icon: Scale, examples: ['Tableaux de bord', 'KPIs temps réel', 'Reporting automatisé'] },
    { letter: 'I', title: 'Impact', description: 'Mesure des résultats', icon: Target, examples: ['ROI tracking', 'A/B testing', 'Feedback loops'] }
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-amber-400 border-amber-500/50">
            Le Framework
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Anatomie du Framework AMIHARBI
          </h2>
          <p className="text-slate-400">Cliquez sur chaque carte pour voir les détails</p>
        </div>

        <div ref={ref} className={`grid grid-cols-2 md:grid-cols-4 gap-4 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          {frameworkComponents.map((component, index) => (
            <div
              key={index}
              className="perspective-1000"
              onMouseEnter={() => setFlippedCard(index)}
              onMouseLeave={() => setFlippedCard(null)}
            >
              <Card 
                className={`relative h-64 cursor-pointer transition-transform duration-500 preserve-3d ${
                  flippedCard === index ? 'rotate-y-180' : ''
                } ${flippedCard === index ? 'bg-amber-900/30' : 'bg-slate-800/50'} border-slate-700 hover:border-amber-500/50`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front */}
                <CardContent className="p-6 text-center absolute inset-0 flex flex-col items-center justify-center" style={{ backfaceVisibility: 'hidden' }}>
                  <div className="text-5xl font-bold text-amber-500 mb-3">
                    {component.letter}
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center mb-3">
                    <component.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <h4 className="font-semibold text-white mb-1">{component.title}</h4>
                  <p className="text-xs text-slate-400">{component.description}</p>
                </CardContent>
                
                {/* Back */}
                <CardContent className="p-4 text-center absolute inset-0 flex flex-col items-center justify-center bg-slate-800/95" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                  <h4 className="font-semibold text-amber-400 mb-3">{component.title}</h4>
                  <div className="space-y-2 text-left w-full">
                    {component.examples.map((example, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                        <span>{example}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Interactive Dashboard Demo
function InteractiveDashboardDemo() {
  const [timeRange, setTimeRange] = useState('month')
  const [selectedKPI, setSelectedKPI] = useState<string | null>(null)
  
  const kpis: KPI[] = [
    { name: 'Chiffre d\'affaires', value: 2450000, target: 2500000, unit: '€', trend: 'up' },
    { name: 'Marge brute', value: 32.5, target: 35, unit: '%', trend: 'up' },
    { name: 'Satisfaction client', value: 87, target: 90, unit: '%', trend: 'stable' },
    { name: 'Productivité', value: 94, target: 95, unit: '%', trend: 'up' },
    { name: 'Coûts opérationnels', value: 780000, target: 750000, unit: '€', trend: 'down' },
    { name: 'Délai de livraison', value: 3.2, target: 3, unit: 'jours', trend: 'up' }
  ]

  const performanceData: PerformanceData[] = [
    { month: 'Jan', actual: 180, predicted: 175, target: 200 },
    { month: 'Fév', actual: 220, predicted: 210, target: 220 },
    { month: 'Mar', actual: 195, predicted: 200, target: 220 },
    { month: 'Avr', actual: 240, predicted: 235, target: 240 },
    { month: 'Mai', actual: 260, predicted: 255, target: 260 },
    { month: 'Jun', actual: 285, predicted: 290, target: 280 }
  ]

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">Tableau de Bord</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Dashboard Interactif
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Visualisez vos performances en temps réel avec le framework AMIHARBI
          </p>
        </div>

        <Card className="border-2 border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Performance Globale</CardTitle>
              <CardDescription>Données simulées à titre d&apos;exemple</CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">Semaine</SelectItem>
                  <SelectItem value="month">Mois</SelectItem>
                  <SelectItem value="quarter">Trimestre</SelectItem>
                  <SelectItem value="year">Année</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filtres
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {/* KPIs Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {kpis.map((kpi, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedKPI === kpi.name 
                      ? 'border-amber-500 bg-amber-50' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                  onClick={() => setSelectedKPI(selectedKPI === kpi.name ? null : kpi.name)}
                >
                  <p className="text-xs text-slate-500 mb-1">{kpi.name}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-slate-900">
                      {typeof kpi.value === 'number' && kpi.value > 100 ? kpi.value.toLocaleString() : kpi.value}
                    </span>
                    <span className="text-sm text-slate-400">{kpi.unit}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    {kpi.trend === 'up' && <TrendingUp className="w-4 h-4 text-green-500" />}
                    {kpi.trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
                    {kpi.trend === 'stable' && <Activity className="w-4 h-4 text-slate-400" />}
                    <span className={`text-xs ${
                      kpi.trend === 'up' ? 'text-green-500' : 
                      kpi.trend === 'down' ? 'text-red-500' : 
                      'text-slate-400'
                    }`}>
                      {kpi.trend === 'up' ? '+12%' : kpi.trend === 'down' ? '-5%' : '0%'}
                    </span>
                  </div>
                  <Progress 
                    value={(kpi.value / kpi.target) * 100} 
                    className="h-1 mt-2"
                  />
                </div>
              ))}
            </div>

            {/* Chart Area */}
            <div className="h-64 bg-slate-50 rounded-lg p-4 relative">
              <div className="absolute top-4 left-4">
                <h4 className="font-semibold text-slate-700">Évolution de la Performance</h4>
                <p className="text-sm text-slate-500">Comparaison réel vs prédit vs objectif</p>
              </div>
              
              {/* Simple Bar Chart */}
              <div className="flex items-end justify-around h-40 mt-12">
                {performanceData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <div className="flex items-end gap-1">
                      <div 
                        className="w-6 bg-blue-500 rounded-t transition-all hover:bg-blue-600"
                        style={{ height: `${data.actual * 0.5}px` }}
                        title={`Réel: ${data.actual}`}
                      />
                      <div 
                        className="w-6 bg-purple-500 rounded-t transition-all hover:bg-purple-600 opacity-60"
                        style={{ height: `${data.predicted * 0.5}px` }}
                        title={`Prédit: ${data.predicted}`}
                      />
                      <div 
                        className="w-6 bg-amber-500 rounded-t transition-all hover:bg-amber-600 opacity-30"
                        style={{ height: `${data.target * 0.5}px` }}
                        title={`Objectif: ${data.target}`}
                      />
                    </div>
                    <span className="text-xs text-slate-500">{data.month}</span>
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="absolute bottom-4 right-4 flex gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-blue-500 rounded" />
                  <span className="text-slate-600">Réel</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-purple-500 rounded opacity-60" />
                  <span className="text-slate-600">Prédit IA</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 bg-amber-500 rounded opacity-30" />
                  <span className="text-slate-600">Objectif</span>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-amber-100 rounded-lg border border-amber-200">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-5 h-5 text-amber-600" />
                <span className="font-semibold text-amber-700">Recommandations IA</span>
              </div>
              <div className="grid md:grid-cols-3 gap-3">
                {[
                  { priority: 'Haute', action: 'Optimiser les coûts opérationnels', impact: '+15% marge' },
                  { priority: 'Moyenne', action: 'Améliorer la satisfaction client', impact: '+5% rétention' },
                  { priority: 'Basse', action: 'Réduire le délai de livraison', impact: '+3% satisfaction' }
                ].map((rec, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 bg-white rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                      rec.priority === 'Haute' ? 'bg-red-500' : 
                      rec.priority === 'Moyenne' ? 'bg-yellow-500' : 
                      'bg-green-500'
                    }`} />
                    <div>
                      <p className="text-sm font-medium text-slate-700">{rec.action}</p>
                      <p className="text-xs text-amber-600">{rec.impact}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <Badge variant="secondary" className="mb-4">Contact</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              Prêt à transformer votre gestion de la performance ?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Découvrez comment le framework AMIHARBI peut révolutionner votre approche du contrôle de gestion grâce à la data science et l&apos;intelligence artificielle.
            </p>
            
            <div className="space-y-4">
              {[
                { icon: BookOpen, label: 'Formation certifiante MBA' },
                { icon: Rocket, label: 'Accompagnement personnalisé' },
                { icon: Globe, label: 'Communauté internationale' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-amber-600" />
                  </div>
                  <span className="text-slate-700">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="border-2 border-amber-200">
            <CardHeader>
              <CardTitle>Demande de démonstration</CardTitle>
              <CardDescription>Recevez une présentation personnalisée du framework</CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Message envoyé !</h3>
                  <p className="text-slate-600">Nous vous contacterons dans les plus brefs délais.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nom complet</Label>
                    <Input 
                      id="name" 
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email professionnel</Label>
                    <Input 
                      id="email" 
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Entreprise</Label>
                    <Input 
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Input 
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold">
                    <Send className="w-4 h-4 mr-2" />
                    Envoyer
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

// Vision Section with Counter Animation
function VisionSection() {
  const { ref, isInView } = useInView()
  const stats = [
    { label: 'Entreprises formées', value: 150, suffix: '+' },
    { label: 'Étudiants MBA', value: 2500, suffix: '+' },
    { label: 'Publications', value: 45, suffix: '' },
    { label: 'Pays', value: 12, suffix: '' }
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`transition-all duration-700 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <Badge variant="outline" className="mb-4 text-amber-400 border-amber-500/50">
              La Vision
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Fonder un Nouveau Courant de Management
            </h2>
            <p className="text-xl text-amber-400 mb-6">
              Transformer AMIHARBI en un mouvement académique africain majeur autour de la data science et de la finance.
            </p>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              La data science et l&apos;intelligence artificielle transforment profondément le pilotage des organisations. AMIHARBI n&apos;est pas seulement une nouvelle approche, c&apos;est le futur standard du contrôle de gestion en Afrique et dans le monde.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="text-center p-4 bg-slate-800/50 rounded-lg">
                  <div className="text-3xl font-bold text-amber-400">
                    {isInView ? (
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    ) : (
                      `0${stat.suffix}`
                    )}
                  </div>
                  <p className="text-sm text-slate-400 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Africa Map */}
          <div className={`relative transition-all duration-700 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="w-full aspect-square max-w-md mx-auto relative">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <defs>
                  <linearGradient id="africaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>
                
                {/* Africa outline */}
                <path
                  d="M100 10 L130 30 L150 50 L160 80 L155 100 L145 120 L130 150 L110 180 L90 190 L70 180 L50 150 L40 120 L35 90 L40 60 L60 30 L80 15 Z"
                  fill="none"
                  stroke="url(#africaGradient)"
                  strokeWidth="2"
                  className="animate-pulse"
                />
                
                {/* Madagascar */}
                <ellipse cx="160" cy="140" rx="12" ry="20" fill="none" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
                
                {/* Connection nodes */}
                {[
                  { x: 100, y: 60 },
                  { x: 80, y: 100 },
                  { x: 120, y: 90 },
                  { x: 90, y: 140 },
                  { x: 110, y: 130 }
                ].map((node, i) => (
                  <g key={i}>
                    <circle cx={node.x} cy={node.y} r="4" fill="#f59e0b" className="animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
                    <circle cx={node.x} cy={node.y} r="8" fill="none" stroke="#f59e0b" strokeWidth="1" opacity="0.3">
                      <animate attributeName="r" from="4" to="16" dur="2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                    </circle>
                  </g>
                ))}
                
                {/* Connection lines */}
                <line x1="100" y1="60" x2="80" y2="100" stroke="#f59e0b" strokeWidth="0.5" opacity="0.3" />
                <line x1="80" y1="100" x2="90" y2="140" stroke="#f59e0b" strokeWidth="0.5" opacity="0.3" />
                <line x1="100" y1="60" x2="120" y2="90" stroke="#f59e0b" strokeWidth="0.5" opacity="0.3" />
                <line x1="120" y1="90" x2="110" y2="130" stroke="#f59e0b" strokeWidth="0.5" opacity="0.3" />
              </svg>
              
              {/* Floating labels */}
              <div className="absolute top-1/4 left-1/4 flex items-center gap-2 text-amber-400">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Innovation</span>
              </div>
              <div className="absolute bottom-1/4 right-1/4 flex items-center gap-2 text-amber-400">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Animated Counter Component
function AnimatedCounter({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = end / steps
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    
    return () => clearInterval(timer)
  }, [end])
  
  return <>{count.toLocaleString()}{suffix}</>
}

// Ecosystem Section
function EcosystemSection() {
  const [activeItem, setActiveItem] = useState(0)
  const { ref, isInView } = useInView()

  const ecosystemItems = [
    { title: 'Un Livre', subtitle: 'Synergie : Data Science & Contrôle de Gestion', icon: BookOpen, color: 'from-blue-500 to-blue-600' },
    { title: 'Une Méthode', subtitle: 'Framework AMIHARBI', icon: Layers, color: 'from-purple-500 to-purple-600' },
    { title: 'Une Formation', subtitle: 'MBA Data Science & Performance Management', icon: GraduationCap, color: 'from-amber-500 to-amber-600' },
    { title: 'Une Plateforme', subtitle: 'Application pédagogique Streamlit', icon: Cpu, color: 'from-teal-500 to-teal-600' }
  ]

  return (
    <section id="ecosystem" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">L'Écosystème</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            L&apos;Écosystème AMIHARBI
          </h2>
        </div>

        <div ref={ref} className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
          {ecosystemItems.map((item, index) => (
            <Card 
              key={index}
              className={`cursor-pointer transition-all duration-300 ${
                activeItem === index 
                  ? 'scale-105 shadow-xl border-2 border-amber-500' 
                  : 'hover:shadow-lg border-2 border-slate-200'
              }`}
              onClick={() => setActiveItem(index)}
            >
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 mx-auto rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 ${
                  activeItem === index ? 'animate-bounce' : ''
                }`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.subtitle}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-white">AMIHARBI</span>
            </div>
            <p className="text-slate-400 text-sm">
              Data Science & AI for Performance Management
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Framework</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Tutoriels</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Cas d'usage</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Formation</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-amber-400 transition-colors">MBA Program</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Certifications</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Webinaires</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>contact@amiharbi.com</li>
              <li>Auteur: Ami Arbi</li>
            </ul>
          </div>
        </div>

        <Separator className="bg-slate-800 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} AMIHARBI Framework. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors">
              <BookOpen className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors">
              <GraduationCap className="w-5 h-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-amber-400 transition-colors">
              <Globe className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main Page
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />
      <HeroSection />
      <DataParadoxSection />
      <DecisionSynthesisSection />
      <InteractiveDemoSection />
      <ValueCreationPipeline />
      <FrameworkAnatomySection />
      <InteractiveDashboardDemo />
      <EcosystemSection />
      <VisionSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
