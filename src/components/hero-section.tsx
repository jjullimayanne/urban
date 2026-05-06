'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, Building2, Home, TrendingUp, Store } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { analytics } from '@/lib/analytics';
import { cn } from '@/lib/utils';

const objectives = [
  { id: 'negocio', label: 'Abrir negócio', icon: Store },
  { id: 'comprar', label: 'Comprar imóvel', icon: Home },
  { id: 'investir', label: 'Investir', icon: TrendingUp },
  { id: 'comercial', label: 'Sala comercial', icon: Building2 },
] as const;

export function HeroSection() {
  const [address, setAddress] = useState('');
  const [selectedObjective, setSelectedObjective] = useState<string>('negocio');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim()) return;

    analytics.analysisStarted(address, selectedObjective);

    const params = new URLSearchParams({
      address: address.trim(),
      category: selectedObjective,
    });
    router.push(`/analise?${params.toString()}`);
  };

  return (
    <section id="analise" className="relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/[0.03] blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pt-20 pb-24 sm:px-6 sm:pt-28 sm:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Dados atualizados em tempo real
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Descubra o potencial de{' '}
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              qualquer endereço
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Análise inteligente de localização com dados de concorrência, segurança,
            potencial comercial e valorização imobiliária.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-10 max-w-2xl"
        >
          {/* Objective selector */}
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            {objectives.map((obj) => {
              const Icon = obj.icon;
              return (
                <button
                  key={obj.id}
                  type="button"
                  onClick={() => {
                    setSelectedObjective(obj.id);
                    analytics.categorySelected(obj.id);
                  }}
                  className={cn(
                    'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all',
                    selectedObjective === obj.id
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-foreground'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {obj.label}
                </button>
              );
            })}
          </div>

          {/* Search input */}
          <div className="relative">
            <div className="flex gap-2 rounded-2xl border border-border/60 bg-background p-2 shadow-lg shadow-primary/5 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
              <div className="flex flex-1 items-center gap-2 pl-3">
                <Search className="h-5 w-5 text-muted-foreground shrink-0" />
                <Input
                  type="text"
                  placeholder="Digite um endereço, bairro ou cidade..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="border-0 bg-transparent p-0 text-base shadow-none focus-visible:ring-0 placeholder:text-muted-foreground/60"
                />
              </div>
              <Button type="submit" size="lg" className="rounded-xl px-6 shrink-0">
                <span className="hidden sm:inline">Analisar grátis</span>
                <span className="sm:hidden">Analisar</span>
              </Button>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            Ex: Av. Paulista, 1000, São Paulo · Copacabana, Rio de Janeiro · Centro, Curitiba
          </p>
        </motion.form>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            { value: '15M+', label: 'Pontos de dados' },
            { value: '5.570', label: 'Cidades cobertas' },
            { value: '98%', label: 'Precisão' },
            { value: '< 30s', label: 'Tempo de análise' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold tracking-tight sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
