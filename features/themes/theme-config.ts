export interface ThemeConfig {
  id: string;
  name: string;
  tokens: {
    colorPrimary: string;
    colorAccent: string;
    colorBackground: string;
    colorForeground: string;
    colorCard: string;
    colorCardForeground: string;
    colorMuted: string;
    colorMutedForeground: string;
    colorBorder: string;
    radius: string;
  };
  defaultPageLayout: string[];
}

export const themes: Record<string, ThemeConfig> = {
  'modern-clean': {
    id: 'modern-clean',
    name: 'Modern Clean',
    tokens: {
      colorPrimary: '#1a56db',
      colorAccent: '#f59e0b',
      colorBackground: '#ffffff',
      colorForeground: '#0f172a',
      colorCard: '#ffffff',
      colorCardForeground: '#0f172a',
      colorMuted: '#f1f5f9',
      colorMutedForeground: '#64748b',
      colorBorder: '#e2e8f0',
      radius: '0.5rem',
    },
    defaultPageLayout: [
      'hero',
      'services',
      'about',
      'service-areas',
      'testimonials',
      'faq',
      'cta-banner',
      'contact'
    ],
  },
  'bold-dark': {
    id: 'bold-dark',
    name: 'Bold Dark',
    tokens: {
      colorPrimary: '#3b82f6',
      colorAccent: '#eab308',
      colorBackground: '#020617',
      colorForeground: '#f8fafc',
      colorCard: '#0f172a',
      colorCardForeground: '#f8fafc',
      colorMuted: '#1e293b',
      colorMutedForeground: '#94a3b8',
      colorBorder: '#334155',
      radius: '0rem',
    },
    defaultPageLayout: [
      'hero',
      'services',
      'about',
      'service-areas',
      'testimonials',
      'cta-banner',
      'contact'
    ],
  }
};
