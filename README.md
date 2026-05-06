# UrbanScore — Análise Inteligente de Localização

MVP fake-door para validar interesse de mercado em análises inteligentes de localização no Brasil. Inspirado no [Placer.ai](https://placer.ai), tropicalizado para o mercado brasileiro.

## Stack

- **Frontend:** Next.js 15, React, TypeScript, TailwindCSS, shadcn/ui, Framer Motion
- **Backend:** API Routes do Next.js (Serverless)
- **Banco:** Supabase Postgres
- **Email:** Resend (TODO: configurar chave)
- **Analytics:** PostHog (TODO: configurar chave)

## Funcionalidades

### Landing Page
- Hero com input de endereço e seleção de objetivo (negócio, imóvel, investimento, sala comercial)
- Seções: como funciona, features, mockup da análise, preços, FAQ, CTA final
- Design premium inspirado em Stripe/Linear/Notion
- 100% responsivo (mobile-first)

### Simulação de Análise
- Loading animado com passos convincentes ("Analisando concorrência...", "Consultando segurança...")
- Score geral de 0 a 100 com ring animado
- Cards de métricas: concorrência, potencial comercial, segurança, valorização, fluxo de pessoas, infraestrutura
- Estabelecimentos próximos
- Seção premium com blur (dados demográficos, imobiliários, mapa de calor)

### Captura de Leads
- Modal com nome, email, WhatsApp (opcional)
- Honeypot anti-spam
- Validação com Zod
- Rate limiting por IP

### Intenção de Compra
- Botão "Desbloquear relatório completo — R$ 39" (não cobra, apenas registra intenção)
- Todos os cliques são rastreados como analytics events

### Analytics
Eventos rastreados:
- `page_view`, `analysis_started`, `analysis_completed`
- `premium_clicked`, `lead_captured`, `purchase_intent_clicked`
- `category_selected`

## Estrutura do Projeto

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Layout raiz (PT-BR, SEO)
│   ├── analise/page.tsx      # Página de análise
│   └── api/
│       ├── leads/route.ts
│       ├── searches/route.ts
│       ├── purchase-intent/route.ts
│       └── analytics/route.ts
├── components/
│   ├── header.tsx
│   ├── footer.tsx
│   ├── hero-section.tsx
│   ├── how-it-works.tsx
│   ├── features-section.tsx
│   ├── mockup-section.tsx
│   ├── pricing-section.tsx
│   ├── faq-section.tsx
│   ├── cta-section.tsx
│   ├── analysis-view.tsx     # Resultados da análise
│   ├── lead-modal.tsx        # Modal de captura
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── analytics.ts          # Client-side analytics
│   ├── db.ts                 # Supabase + fallback in-memory
│   ├── mock-analysis.ts      # Gerador de dados mock realistas
│   ├── rate-limit.ts         # Rate limiting por IP
│   ├── supabase.ts           # Cliente Supabase
│   ├── utils.ts              # cn() helper
│   └── validation.ts         # Schemas Zod
supabase/
└── schema.sql                # Schema SQL completo com RLS
```

## Setup Local

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env
```

Edite `.env` com suas chaves (todos são opcionais para dev — o app funciona com dados mockados):

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key
RESEND_API_KEY=re_sua_chave
NEXT_PUBLIC_POSTHOG_KEY=phc_sua_chave
```

### 3. Rodar em dev

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

### 4. Configurar banco (Supabase)

No [Supabase Dashboard](https://app.supabase.com), vá em SQL Editor e execute o conteúdo de `supabase/schema.sql`.

## Docker

```bash
docker compose up --build
```

Acessa em [http://localhost:3000](http://localhost:3000)

## Deploy na Vercel

1. Push para o GitHub
2. Importe o projeto na [Vercel](https://vercel.com)
3. Configure as variáveis de ambiente:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `RESEND_API_KEY`
   - `NEXT_PUBLIC_POSTHOG_KEY`
   - `NEXT_PUBLIC_POSTHOG_HOST`
4. Deploy automático a cada push

## Schema do Banco

| Tabela | Campos principais |
|--------|------------------|
| `leads` | name, email, whatsapp, address, category |
| `searches` | address, category, ip_address |
| `purchase_intents` | address, category, price |
| `analysis_events` | event, properties (JSONB) |

Todas as tabelas possuem RLS configurado: insert público, leitura apenas autenticado.

## TODOs

- [ ] Configurar Resend para envio real de emails
- [ ] Configurar PostHog para analytics real
- [ ] Conectar Supabase real
- [ ] Implementar mapa real com Mapbox/Google Maps
- [ ] Adicionar dados reais de Google Places API
- [ ] Implementar scraping de imóveis (Zap, VivaReal, QuintoAndar)
- [ ] Integrar API de segurança pública
- [ ] Implementar gateway de pagamento (Stripe/Mercado Pago)
- [ ] Adicionar autenticação de usuários
- [ ] Dashboard admin para visualizar leads e métricas
