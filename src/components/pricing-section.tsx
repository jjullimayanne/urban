'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Grátis',
    price: 'R$ 0',
    period: '',
    description: 'Perfeito para uma primeira análise rápida.',
    features: [
      'Score geral de localização',
      'Visão geral da região',
      '1 análise por dia',
      'Dados básicos de concorrência',
    ],
    cta: 'Começar grátis',
    popular: false,
  },
  {
    name: 'Pro',
    price: 'R$ 39',
    period: '/relatório',
    description: 'Relatório completo com todos os dados detalhados.',
    features: [
      'Tudo do plano Grátis',
      'Relatório PDF completo',
      'Dados detalhados de segurança',
      'Análise de valorização imobiliária',
      'Mapa de calor de concorrência',
      'Dados demográficos completos',
      'Suporte por email',
    ],
    cta: 'Desbloquear relatório',
    popular: true,
  },
  {
    name: 'Empresa',
    price: 'Sob consulta',
    period: '',
    description: 'Para imobiliárias, redes e investidores.',
    features: [
      'Tudo do plano Pro',
      'Análises ilimitadas',
      'API de integração',
      'Dashboard personalizado',
      'Dados em tempo real',
      'Gerente de conta dedicado',
      'SLA garantido',
    ],
    cta: 'Falar com vendas',
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="precos" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Planos simples e transparentes
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Comece gratuitamente. Pague apenas quando precisar de dados detalhados.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border p-8 ${
                plan.popular
                  ? 'border-primary bg-primary/[0.02] shadow-xl shadow-primary/10'
                  : 'border-border/60'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground">
                    Mais popular
                  </span>
                </div>
              )}
              <div>
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">{plan.price}</span>
                  {plan.period && (
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className="mt-8 w-full"
                variant={plan.popular ? 'default' : 'outline'}
                render={<a href="#analise" />}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
