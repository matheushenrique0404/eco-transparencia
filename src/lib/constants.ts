/**
 * Constantes do sistema Eco Transparência
 */

export const MESSAGES = {
  SUCCESS: {
    MSG_001: 'Consulta realizada com sucesso.',
  },
  ERROR: {
    MSG_002: 'CPF/CNPJ inexistente.',
  },
  WARNING: {
    MSG_003: 'Essa empresa possui pendências.',
  },
  CONFIRMATION: {
    MSG_004: 'Deseja exportar os resultados?',
  },
} as const

export const BASE_PUBLICA_LABELS = {
  IBAMA: 'IBAMA',
  ICMBIO: 'ICMBio',
  MTE: 'Ministério do Trabalho e Emprego',
  PORTAL_TRANSPARENCIA: 'Portal da Transparência',
} as const

export const BASE_PUBLICA_COLORS = {
  IBAMA: 'text-base-ibama bg-base-ibama',
  ICMBIO: 'text-base-icmbio bg-base-icmbio',
  MTE: 'text-base-mte bg-base-mte',
  PORTAL_TRANSPARENCIA: 'text-base-portal bg-base-portal',
} as const

export const SCORE_RANGES = {
  EXCELLENT: { min: 80, max: 100, label: 'Excelente', color: 'text-score-excellent bg-score-excellent' },
  GOOD: { min: 60, max: 79, label: 'Bom', color: 'text-score-good bg-score-good' },
  WARNING: { min: 40, max: 59, label: 'Atenção', color: 'text-score-warning bg-score-warning' },
  POOR: { min: 0, max: 39, label: 'Crítico', color: 'text-score-poor bg-score-poor' },
} as const

export const SHARE_PLATFORMS = {
  X: { name: 'X (Twitter)', url: 'https://x.com/intent/tweet' },
  FACEBOOK: { name: 'Facebook', url: 'https://www.facebook.com/sharer/sharer.php' },
  INSTAGRAM: { name: 'Instagram', url: 'https://www.instagram.com' },
  BLUESKY: { name: 'Bluesky', url: 'https://bsky.app/intent/compose' },
  TIKTOK: { name: 'TikTok', url: 'https://www.tiktok.com' },
} as const

export const APP_CONFIG = {
  NAME: 'Eco Transparência',
  DESCRIPTION: 'Sistema de consulta socioambiental consolidado',
  VERSION: '1.0.0',
  BASE_URL: process.env.APP_BASE_URL || 'http://localhost:3000',
} as const

export const VALIDATION_RULES = {
  MIN_SEARCH_LENGTH: 2,
  MAX_SEARCH_LENGTH: 100,
  CPF_LENGTH: 11,
  CNPJ_LENGTH: 14,
} as const
