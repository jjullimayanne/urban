'use client';

import { motion } from 'framer-motion';
import {
  Shield,
  TrendingUp,
  Users,
  MapPin,
  Building,
  BarChart3,
} from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Score de localização',
    description: 'Pontuação de 0 a 100 baseada em múltiplos indicadores para decisões rápidas.',
  },
  {
    icon: Users,
    title: 'Análise de concorrência',
    description: 'Mapeamento de todos os negócios similares na região com raio personalizável.',
  },
  {
    icon: Shield,
    title: 'Índice de segurança',
    description: 'Dados de segurança pública atualizados com indicadores por tipo de ocorrência.',
  },
  {
    icon: TrendingUp,
    title: 'Valorização imobiliária',
    description: 'Tendências de preço por m², histórico de valorização e projeções futuras.',
  },
  {
    icon: MapPin,
    title: 'Fluxo de pessoas',
    description: 'Estimativa de tráfego de pedestres e veículos ao longo do dia.',
  },
  {
    icon: Building,
    title: 'Infraestrutura',
    description: 'Proximidade de transporte, escolas, hospitais, mercados e serviços essenciais.',
  },
];

export function FeaturesSection() {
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
            Inteligência completa em um só lugar
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Cruzamos dados de dezenas de fontes para entregar a análise mais completa do mercado.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-2xl border border-border/40 bg-background p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
