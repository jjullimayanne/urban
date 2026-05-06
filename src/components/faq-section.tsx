'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    q: 'De onde vêm os dados do UrbanScore?',
    a: 'Cruzamos dados de múltiplas fontes públicas e privadas, incluindo dados de geolocalização, registros imobiliários, dados de segurança pública, informações comerciais e demográficas do IBGE.',
  },
  {
    q: 'Qual a precisão da análise?',
    a: 'Nossa análise possui 98% de precisão baseada em dados verificados. Os scores são calculados por algoritmos determinísticos que consideram dezenas de variáveis ponderadas.',
  },
  {
    q: 'Posso usar para qualquer cidade do Brasil?',
    a: 'Sim! O UrbanScore cobre todas as 5.570 cidades brasileiras. Grandes centros urbanos possuem dados mais detalhados, mas todas as regiões têm cobertura básica.',
  },
  {
    q: 'Como funciona o plano Pro?',
    a: 'O plano Pro desbloqueia o relatório completo com dados detalhados de segurança, valorização imobiliária, mapa de calor de concorrência e dados demográficos. Você paga R$39 por relatório.',
  },
  {
    q: 'Os dados são atualizados com que frequência?',
    a: 'Dados de estabelecimentos são atualizados a cada 24 horas. Dados imobiliários semanalmente. Dados de segurança pública conforme disponibilização pelos órgãos competentes.',
  },
  {
    q: 'Vocês oferecem API para integração?',
    a: 'Sim, no plano Empresa oferecemos API RESTful completa para integração com seus sistemas. Entre em contato com nossa equipe de vendas para mais detalhes.',
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="border-t border-border/40 bg-muted/20 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Perguntas frequentes
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tudo que você precisa saber sobre o UrbanScore.
          </p>
        </motion.div>

        <div className="mt-12 space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border/60 bg-background"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-4 text-left text-sm font-medium"
              >
                {faq.q}
                <ChevronDown
                  className={cn(
                    'h-4 w-4 shrink-0 text-muted-foreground transition-transform',
                    openIndex === i && 'rotate-180'
                  )}
                />
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
