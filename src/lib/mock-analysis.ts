export interface AnalysisResult {
  score: number;
  competition: { label: string; score: number; detail: string };
  commercial: { label: string; score: number; detail: string };
  safety: { label: string; score: number; detail: string };
  appreciation: { label: string; score: number; detail: string };
  traffic: { label: string; score: number; detail: string };
  infrastructure: { label: string; score: number; detail: string };
  demographics: {
    population: string;
    avgIncome: string;
    ageGroup: string;
  };
  realEstate: {
    avgPrice: string;
    pricePerSqm: string;
    trend: string;
  };
  nearbyPlaces: Array<{
    name: string;
    type: string;
    distance: string;
    rating: number;
  }>;
}

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickLabel(score: number, labels: [string, string, string, string]): string {
  if (score >= 80) return labels[0];
  if (score >= 60) return labels[1];
  if (score >= 40) return labels[2];
  return labels[3];
}

export function generateMockAnalysis(address: string, category: string): AnalysisResult {
  const seed = address.length + category.length;
  const base = 55 + (seed % 30);

  const competitionScore = rand(base - 15, Math.min(base + 15, 100));
  const commercialScore = rand(base - 10, Math.min(base + 20, 100));
  const safetyScore = rand(base - 20, Math.min(base + 10, 100));
  const appreciationScore = rand(base - 10, Math.min(base + 15, 100));
  const trafficScore = rand(base - 15, Math.min(base + 15, 100));
  const infraScore = rand(base - 5, Math.min(base + 10, 100));

  const overall = Math.round(
    competitionScore * 0.2 +
    commercialScore * 0.25 +
    safetyScore * 0.2 +
    appreciationScore * 0.15 +
    trafficScore * 0.1 +
    infraScore * 0.1
  );

  return {
    score: Math.min(Math.max(overall, 30), 95),
    competition: {
      score: competitionScore,
      label: pickLabel(competitionScore, ['Baixa', 'Moderada', 'Alta', 'Muito Alta']),
      detail: competitionScore >= 70
        ? 'Poucos concorrentes diretos na região'
        : 'Região com presença significativa de concorrentes',
    },
    commercial: {
      score: commercialScore,
      label: pickLabel(commercialScore, ['Muito Alto', 'Alto', 'Moderado', 'Baixo']),
      detail: commercialScore >= 70
        ? 'Alto fluxo de pessoas e boa visibilidade comercial'
        : 'Potencial comercial em crescimento na região',
    },
    safety: {
      score: safetyScore,
      label: pickLabel(safetyScore, ['Excelente', 'Boa', 'Regular', 'Atenção']),
      detail: safetyScore >= 70
        ? 'Índices de segurança acima da média da cidade'
        : 'Região com índices de segurança medianos',
    },
    appreciation: {
      score: appreciationScore,
      label: pickLabel(appreciationScore, ['Muito Alta', 'Média-Alta', 'Média', 'Baixa']),
      detail: appreciationScore >= 70
        ? 'Valorização imobiliária consistente nos últimos 5 anos'
        : 'Tendência de valorização moderada na região',
    },
    traffic: {
      score: trafficScore,
      label: pickLabel(trafficScore, ['Intenso', 'Alto', 'Moderado', 'Baixo']),
      detail: trafficScore >= 70
        ? 'Alto fluxo de pedestres e veículos'
        : 'Fluxo moderado com potencial de crescimento',
    },
    infrastructure: {
      score: infraScore,
      label: pickLabel(infraScore, ['Completa', 'Boa', 'Básica', 'Limitada']),
      detail: infraScore >= 70
        ? 'Região bem servida por transporte e serviços'
        : 'Infraestrutura básica disponível na região',
    },
    demographics: {
      population: `${rand(15, 85)}.${rand(100, 999)} habitantes`,
      avgIncome: `R$ ${rand(2, 12)}.${rand(100, 999)},00`,
      ageGroup: `${rand(25, 45)}-${rand(46, 65)} anos`,
    },
    realEstate: {
      avgPrice: `R$ ${rand(250, 980)}.000`,
      pricePerSqm: `R$ ${rand(4, 15)}.${rand(100, 999)}/m²`,
      trend: appreciationScore >= 60 ? '+' + rand(3, 18) + '% ao ano' : rand(1, 5) + '% ao ano',
    },
    nearbyPlaces: [
      { name: 'Supermercado Extra', type: 'Mercado', distance: `${rand(100, 500)}m`, rating: 4.2 },
      { name: 'Farmácia São Paulo', type: 'Farmácia', distance: `${rand(50, 300)}m`, rating: 4.0 },
      { name: 'Estação Metrô', type: 'Transporte', distance: `${rand(200, 800)}m`, rating: 3.8 },
      { name: 'Shopping Center', type: 'Comércio', distance: `${rand(300, 1200)}m`, rating: 4.5 },
      { name: 'Hospital Municipal', type: 'Saúde', distance: `${rand(500, 2000)}m`, rating: 3.5 },
      { name: 'Escola Estadual', type: 'Educação', distance: `${rand(200, 600)}m`, rating: 3.9 },
    ],
  };
}
