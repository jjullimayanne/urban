import { z } from 'zod';

export const leadSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').max(100),
  email: z.string().email('Email inválido'),
  whatsapp: z.string().max(20).optional(),
  address: z.string().min(3, 'Endereço inválido').max(300),
  category: z.enum(['negocio', 'comprar', 'investir', 'comercial']),
});

export const searchSchema = z.object({
  address: z.string().min(3).max(300),
  category: z.enum(['negocio', 'comprar', 'investir', 'comercial']),
});

export const purchaseIntentSchema = z.object({
  address: z.string().min(3).max(300),
  category: z.enum(['negocio', 'comprar', 'investir', 'comercial']),
  price: z.number().positive(),
});

export const analyticsEventSchema = z.object({
  event: z.string().min(1).max(100),
  properties: z.record(z.string(), z.unknown()).optional(),
});

export type Lead = z.infer<typeof leadSchema>;
export type SearchEvent = z.infer<typeof searchSchema>;
export type PurchaseIntent = z.infer<typeof purchaseIntentSchema>;
