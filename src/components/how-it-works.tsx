'use client';

import { motion } from 'framer-motion';
import { Search, BarChart3, FileText, Zap } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Digite o endereço',
    description: 'Informe qualquer endereço, bairro ou cidade do Brasil.',
  },
  {
    icon: Zap,
    title: 'Análise instantânea',
    description: 'Nossa IA cruza milhões de dados em segundos.',
  },
  {
    icon: BarChart3,
    title: 'Score inteligente',
    description: 'Receba um score de 0 a 100 com insights detalhados.',
  },
  {
    icon: FileText,
    title: 'Relatório completo',
    description: 'Baixe o relatório com dados de concorrência, segurança e mais.',
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Como funciona
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Em poucos segundos, transformamos dados brutos em inteligência acionável.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="mt-1 text-xs font-medium text-muted-foreground">
                  Passo {i + 1}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
