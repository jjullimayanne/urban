'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Shield, Users, Building } from 'lucide-react';

const mockCards = [
  { icon: TrendingUp, label: 'Potencial Comercial', value: '82/100', color: 'text-emerald-600' },
  { icon: Shield, label: 'Segurança', value: '71/100', color: 'text-blue-600' },
  { icon: Users, label: 'Concorrência', value: 'Moderada', color: 'text-amber-600' },
  { icon: Building, label: 'Valorização', value: '+12% a.a.', color: 'text-purple-600' },
];

export function MockupSection() {
  return (
    <section className="border-t border-border/40 bg-muted/20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Veja como é uma análise
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Exemplo de análise para a Av. Paulista, São Paulo.
          </p>
        </motion.div>

        {/* Mock dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-12 max-w-4xl"
        >
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-background shadow-2xl shadow-primary/5">
            {/* Top bar */}
            <div className="flex items-center gap-2 border-b border-border/40 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-amber-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
              </div>
              <div className="ml-4 flex-1 rounded-md bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
                urbanscore.com.br/analise?address=av-paulista-1000
              </div>
            </div>

            <div className="p-6 sm:p-8">
              {/* Score header */}
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
                <div className="relative">
                  <svg className="h-32 w-32" viewBox="0 0 120 120">
                    <circle
                      cx="60" cy="60" r="52"
                      fill="none" stroke="currentColor"
                      className="text-muted/30" strokeWidth="8"
                    />
                    <circle
                      cx="60" cy="60" r="52"
                      fill="none" stroke="currentColor"
                      className="text-primary" strokeWidth="8"
                      strokeDasharray={`${74 * 3.27} 327`}
                      strokeLinecap="round"
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold">74</span>
                    <span className="text-xs text-muted-foreground">/100</span>
                  </div>
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="text-xl font-semibold">Av. Paulista, 1000</h3>
                  <p className="text-sm text-muted-foreground">São Paulo, SP · Bela Vista</p>
                  <p className="mt-2 text-sm text-emerald-600 font-medium">
                    Localização com bom potencial
                  </p>
                </div>
              </div>

              {/* Cards */}
              <div className="mt-8 grid gap-3 grid-cols-2 lg:grid-cols-4">
                {mockCards.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.label}
                      className="rounded-xl border border-border/40 bg-muted/20 p-4"
                    >
                      <Icon className={`h-5 w-5 ${card.color}`} />
                      <div className="mt-2 text-xs text-muted-foreground">{card.label}</div>
                      <div className="mt-1 text-lg font-semibold">{card.value}</div>
                    </div>
                  );
                })}
              </div>

              {/* Blurred premium section */}
              <div className="relative mt-8 rounded-xl border border-border/40 p-6">
                <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/60 backdrop-blur-md">
                  <div className="text-center">
                    <div className="text-sm font-medium">Dados premium</div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      Desbloqueie o relatório completo
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <div className="text-xs text-muted-foreground">Preço médio/m²</div>
                    <div className="text-lg font-bold">R$ 8.450</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Renda média</div>
                    <div className="text-lg font-bold">R$ 6.800</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Valorização 5a</div>
                    <div className="text-lg font-bold">+45%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
