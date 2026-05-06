'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp, Shield, Users, Building, MapPin,
  Footprints, Landmark, Lock, ShoppingCart, Star,
  ArrowRight, Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LeadModal } from '@/components/lead-modal';
import { analytics } from '@/lib/analytics';
import { generateMockAnalysis, type AnalysisResult } from '@/lib/mock-analysis';
import { cn } from '@/lib/utils';

const loadingSteps = [
  { text: 'Geocodificando endereço...', duration: 1200 },
  { text: 'Analisando concorrência na região...', duration: 1800 },
  { text: 'Consultando dados de segurança...', duration: 1500 },
  { text: 'Calculando potencial comercial...', duration: 1400 },
  { text: 'Buscando dados imobiliários...', duration: 1600 },
  { text: 'Analisando fluxo de pessoas...', duration: 1200 },
  { text: 'Gerando score inteligente...', duration: 1000 },
];

const categoryLabels: Record<string, string> = {
  negocio: 'Abrir negócio',
  comprar: 'Comprar imóvel',
  investir: 'Investir',
  comercial: 'Sala comercial',
};

interface Props {
  address: string;
  category: string;
}

function ScoreRing({ score, size = 140 }: { score: number; size?: number }) {
  const r = (size - 16) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  const color =
    score >= 75 ? 'text-emerald-500' : score >= 50 ? 'text-amber-500' : 'text-red-500';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="currentColor"
          className="text-muted/20" strokeWidth="10"
        />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="currentColor"
          className={color} strokeWidth="10"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-4xl font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {score}
        </motion.span>
        <span className="text-sm text-muted-foreground">/100</span>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
  score,
  detail,
  delay,
  blurred,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  score: number;
  detail: string;
  delay: number;
  blurred?: boolean;
}) {
  const color =
    score >= 75 ? 'text-emerald-600 bg-emerald-50' :
    score >= 50 ? 'text-amber-600 bg-amber-50' :
    'text-red-600 bg-red-50';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={cn(
        'rounded-xl border border-border/40 p-5 transition-all hover:shadow-md',
        blurred && 'relative'
      )}
    >
      {blurred && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-background/70 backdrop-blur-sm">
          <Lock className="h-5 w-5 text-muted-foreground" />
        </div>
      )}
      <div className="flex items-center justify-between">
        <div className={cn('flex h-9 w-9 items-center justify-center rounded-lg', color)}>
          <Icon className="h-4.5 w-4.5" />
        </div>
        <Badge variant="secondary" className="text-xs">
          {score}/100
        </Badge>
      </div>
      <div className="mt-3">
        <div className="text-sm text-muted-foreground">{label}</div>
        <div className="mt-0.5 text-lg font-semibold">{value}</div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{detail}</p>
    </motion.div>
  );
}

export function AnalysisView({ address, category }: Props) {
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [purchaseLoading, setPurchaseLoading] = useState(false);

  useEffect(() => {
    let stepIndex = 0;

    const advanceStep = () => {
      if (stepIndex < loadingSteps.length - 1) {
        stepIndex++;
        setCurrentStep(stepIndex);
        setTimeout(advanceStep, loadingSteps[stepIndex].duration);
      } else {
        setTimeout(() => {
          const analysis = generateMockAnalysis(address, category);
          setResult(analysis);
          setLoading(false);
          analytics.analysisCompleted(address, category, analysis.score);

          // Track search
          fetch('/api/searches', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address, category }),
          }).catch(() => {});
        }, 800);
      }
    };

    setTimeout(advanceStep, loadingSteps[0].duration);
  }, [address, category]);

  const handlePurchaseIntent = useCallback(async () => {
    setPurchaseLoading(true);
    analytics.purchaseIntentClicked(address, category, 39);

    try {
      await fetch('/api/purchase-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ address, category, price: 39 }),
      });
    } catch {
      // non-blocking
    }

    setTimeout(() => {
      setPurchaseLoading(false);
      setLeadModalOpen(true);
    }, 1500);
  }, [address, category]);

  const handleUnlock = useCallback(() => {
    analytics.premiumClicked(address, category);
    setLeadModalOpen(true);
  }, [address, category]);

  if (loading) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-24 sm:py-32">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-md text-center"
        >
          <div className="mx-auto mb-8">
            <div className="relative mx-auto h-20 w-20">
              <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-8 w-8 text-primary animate-pulse" />
              </div>
            </div>
          </div>

          <h2 className="text-xl font-semibold">Analisando localização</h2>
          <p className="mt-1 text-sm text-muted-foreground">{address}</p>

          <div className="mt-8 space-y-3">
            <AnimatePresence mode="wait">
              {loadingSteps.map((step, i) => (
                i <= currentStep && (
                  <motion.div
                    key={step.text}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: i === currentStep ? 1 : 0.5, x: 0 }}
                    className="flex items-center gap-3 text-sm"
                  >
                    {i < currentStep ? (
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                        <div className="h-2 w-2 rounded-full bg-emerald-500" />
                      </div>
                    ) : (
                      <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    )}
                    <span className={i < currentStep ? 'text-muted-foreground' : 'text-foreground'}>
                      {step.text}
                    </span>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>

          {/* Progress bar */}
          <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: '0%' }}
              animate={{
                width: `${((currentStep + 1) / loadingSteps.length) * 100}%`,
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left"
      >
        <ScoreRing score={result.score} />
        <div>
          <Badge variant="secondary" className="mb-2">
            {categoryLabels[category] || category}
          </Badge>
          <h1 className="text-2xl font-bold sm:text-3xl">{address}</h1>
          <p className="mt-1 text-muted-foreground">
            {result.score >= 75
              ? 'Excelente localização para o seu objetivo'
              : result.score >= 50
              ? 'Localização com bom potencial'
              : 'Localização que requer atenção em alguns aspectos'}
          </p>
        </div>
      </motion.div>

      {/* Metric cards */}
      <div className="mt-10 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <MetricCard
          icon={Users}
          label="Concorrência"
          value={result.competition.label}
          score={result.competition.score}
          detail={result.competition.detail}
          delay={0.1}
        />
        <MetricCard
          icon={TrendingUp}
          label="Potencial Comercial"
          value={result.commercial.label}
          score={result.commercial.score}
          detail={result.commercial.detail}
          delay={0.2}
        />
        <MetricCard
          icon={Shield}
          label="Segurança"
          value={result.safety.label}
          score={result.safety.score}
          detail={result.safety.detail}
          delay={0.3}
        />
        <MetricCard
          icon={Building}
          label="Valorização"
          value={result.appreciation.label}
          score={result.appreciation.score}
          detail={result.appreciation.detail}
          delay={0.4}
        />
        <MetricCard
          icon={Footprints}
          label="Fluxo de Pessoas"
          value={result.traffic.label}
          score={result.traffic.score}
          detail={result.traffic.detail}
          delay={0.5}
        />
        <MetricCard
          icon={Landmark}
          label="Infraestrutura"
          value={result.infrastructure.label}
          score={result.infrastructure.score}
          detail={result.infrastructure.detail}
          delay={0.6}
        />
      </div>

      {/* Nearby places */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mt-10"
      >
        <h2 className="text-lg font-semibold">Estabelecimentos próximos</h2>
        <div className="mt-4 grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {result.nearbyPlaces.map((place) => (
            <div
              key={place.name}
              className="flex items-center gap-3 rounded-xl border border-border/40 p-4"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted/50">
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{place.name}</div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{place.type}</span>
                  <span>·</span>
                  <span>{place.distance}</span>
                  <span>·</span>
                  <span className="flex items-center gap-0.5">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    {place.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Premium blurred sections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-10"
      >
        <h2 className="text-lg font-semibold">Dados detalhados</h2>

        <div className="relative mt-4 overflow-hidden rounded-2xl border border-border/40 p-6">
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-background/70 backdrop-blur-md">
            <Lock className="h-8 w-8 text-muted-foreground mb-3" />
            <h3 className="text-lg font-semibold">Conteúdo premium</h3>
            <p className="mt-1 text-sm text-muted-foreground max-w-xs text-center">
              Desbloqueie dados demográficos, imobiliários e mapa de calor completo.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button onClick={handleUnlock}>
                Desbloquear análise completa
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Demografia</h4>
              <div className="mt-3 space-y-2">
                <div>
                  <div className="text-xs text-muted-foreground">População</div>
                  <div className="font-semibold">{result.demographics.population}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Renda média</div>
                  <div className="font-semibold">{result.demographics.avgIncome}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Faixa etária principal</div>
                  <div className="font-semibold">{result.demographics.ageGroup}</div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Imobiliário</h4>
              <div className="mt-3 space-y-2">
                <div>
                  <div className="text-xs text-muted-foreground">Preço médio</div>
                  <div className="font-semibold">{result.realEstate.avgPrice}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Preço/m²</div>
                  <div className="font-semibold">{result.realEstate.pricePerSqm}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Tendência</div>
                  <div className="font-semibold text-emerald-600">{result.realEstate.trend}</div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground">Mapa de Calor</h4>
              <div className="mt-3 h-32 rounded-lg bg-muted/50 flex items-center justify-center">
                <span className="text-xs text-muted-foreground">Mapa de densidade</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Purchase intent CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-10 overflow-hidden rounded-2xl bg-primary p-8 text-center text-primary-foreground sm:p-12"
      >
        <h2 className="text-2xl font-bold sm:text-3xl">
          Relatório completo por R$ 39
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-primary-foreground/80">
          Receba o relatório em PDF com todos os dados detalhados, incluindo mapa
          de calor, dados demográficos completos e análise de valorização.
        </p>
        <Button
          size="lg"
          variant="secondary"
          className="mt-6 rounded-xl text-base"
          onClick={handlePurchaseIntent}
          disabled={purchaseLoading}
        >
          {purchaseLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processando...
            </>
          ) : (
            <>
              Desbloquear relatório completo — R$ 39
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
        <p className="mt-3 text-xs text-primary-foreground/60">
          Pagamento único · PDF para download · Dados atualizados
        </p>
      </motion.div>

      {/* Back link */}
      <div className="mt-8 text-center">
        <a
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Analisar outro endereço
        </a>
      </div>

      <LeadModal
        open={leadModalOpen}
        onOpenChange={setLeadModalOpen}
        address={address}
        category={category}
      />
    </div>
  );
}
