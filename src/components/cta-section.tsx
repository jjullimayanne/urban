'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CTASection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16 sm:py-20"
        >
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 blur-3xl" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Pronto para tomar decisões mais inteligentes?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Junte-se a milhares de empreendedores e investidores que usam dados
            para escolher a melhor localização.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="mt-8 rounded-xl text-base"
            render={<a href="#analise" />}
          >
            Analisar endereço grátis
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
