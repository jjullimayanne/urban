'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AnalysisView } from '@/components/analysis-view';

function AnalysisContent() {
  const searchParams = useSearchParams();
  const address = searchParams.get('address') || '';
  const category = searchParams.get('category') || 'negocio';

  if (!address) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Nenhum endereço informado</h2>
          <p className="mt-2 text-muted-foreground">
            Volte para a página inicial e digite um endereço para analisar.
          </p>
          <a
            href="/"
            className="mt-4 inline-block text-sm text-primary hover:underline"
          >
            ← Voltar para a página inicial
          </a>
        </div>
      </div>
    );
  }

  return <AnalysisView address={address} category={category} />;
}

export default function AnalisePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex flex-1 items-center justify-center p-16">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          }
        >
          <AnalysisContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
