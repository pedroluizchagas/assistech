// Premium Welcome Page - Design de Classe Mundial
// Assistência Técnica SaaS - Interface Impactante

import React from 'react'
import { 
  Smartphone, 
  TrendingUp, 
  Users, 
  Shield, 
  Zap, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  Play,
  Star,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function PremiumWelcome() {
  const features = [
    {
      icon: Smartphone,
      title: 'Gestão Completa',
      description: 'Controle total das ordens de serviço, estoque e clientes em uma plataforma intuitiva.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: TrendingUp,
      title: 'Analytics Avançado',
      description: 'Insights inteligentes e relatórios detalhados para impulsionar seu negócio.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: Shield,
      title: 'Segurança Enterprise',
      description: 'Proteção de dados com criptografia de nível bancário e backups automáticos.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Zap,
      title: 'IA Integrada',
      description: 'Automação inteligente e sugestões baseadas em machine learning.',
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  const stats = [
    { label: 'Empresas Ativas', value: '2,500+', change: '+15%' },
    { label: 'OS Processadas', value: '1.2M+', change: '+28%' },
    { label: 'Satisfação', value: '98.5%', change: '+2.1%' },
    { label: 'Uptime', value: '99.99%', change: 'Garantido' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-indigo-50/20 to-purple-50/30 dark:from-blue-900/10 dark:via-indigo-900/5 dark:to-purple-900/10" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-400/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-6 pt-20 pb-32">
        <div className="text-center mb-20">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass-premium px-4 py-2 rounded-full text-sm font-medium mb-8 hover-glow">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="gradient-text">Líder de Mercado em Assistência Técnica</span>
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-current" />
              ))}
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
            <span className="gradient-text-premium">Assistência Técnica</span>
            <br />
            <span className="text-foreground">do Futuro</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            Transforme seu negócio com a plataforma SaaS mais avançada para gestão de 
            assistência técnica de smartphones. <span className="gradient-text font-semibold">IA integrada</span>, 
            analytics poderosos e design premium.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button size="xl" variant="premium" className="group">
              <span>Começar Gratuitamente</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="xl" variant="glass" className="group">
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              <span>Ver Demo (2 min)</span>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="text-sm text-muted-foreground mb-12">
            ✨ Sem cartão de crédito • ⚡ Setup em 5 minutos • 🛡️ Dados seguros
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="glass-card p-6 text-center hover-lift group transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="text-3xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground mb-1">{stat.label}</div>
              <div className="text-xs text-green-600 font-medium">{stat.change}</div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="glass-premium p-8 hover-lift group transition-all duration-500"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className={cn(
                "w-16 h-16 rounded-2xl bg-gradient-to-r flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300",
                feature.gradient
              )}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-4 group-hover:gradient-text transition-all">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Dashboard Preview */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            <span className="gradient-text">Interface Premium</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Design minimalista e elegante, otimizado para produtividade máxima
          </p>
          
          <div className="glass-premium p-8 hover-scale group max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-12 shadow-premium">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-sm text-muted-foreground">assistencia-tecnica.com</div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl"></div>
                    <div>
                      <div className="h-4 bg-gradient-to-r from-slate-300 to-slate-200 dark:from-slate-600 dark:to-slate-700 rounded w-32 mb-2"></div>
                      <div className="h-3 bg-gradient-to-r from-slate-200 to-slate-100 dark:from-slate-700 dark:to-slate-800 rounded w-24"></div>
                    </div>
                  </div>
                  <Button size="sm" variant="premium">Dashboard</Button>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mt-8">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-20 bg-gradient-to-br from-white/50 to-slate-100/50 dark:from-slate-700/50 dark:to-slate-800/50 rounded-xl border border-white/20 hover-glow"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center glass-premium p-12 max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold mb-6">
            Pronto para Revolucionar sua <span className="gradient-text">Assistência Técnica</span>?
          </h3>
          <p className="text-muted-foreground mb-8 text-lg">
            Junte-se a milhares de empresas que já transformaram seus negócios
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="xl" variant="premium" className="group">
              <Zap className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              <span>Começar Agora</span>
            </Button>
            <Button size="xl" variant="outline">
              <Users className="w-5 h-5 mr-2" />
              <span>Falar com Vendas</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}