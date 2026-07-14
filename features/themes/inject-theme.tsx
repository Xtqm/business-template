import { getTheme } from './get-theme';
import type { Business } from '../businesses/resolve-tenant';

interface InjectThemeProps {
  business: Business | null;
}

export function InjectTheme({ business }: InjectThemeProps) {
  const theme = getTheme(business?.theme_id);
  
  // Use business overrides if present, otherwise fallback to theme defaults
  const primaryColor = business?.primary_color || theme.tokens.colorPrimary;
  const accentColor = business?.accent_color || theme.tokens.colorAccent;

  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
        :root {
          --primary: ${primaryColor};
          --accent: ${accentColor};
          --background: ${theme.tokens.colorBackground};
          --foreground: ${theme.tokens.colorForeground};
          --card: ${theme.tokens.colorCard};
          --card-foreground: ${theme.tokens.colorCardForeground};
          --popover: ${theme.tokens.colorCard};
          --popover-foreground: ${theme.tokens.colorCardForeground};
          --muted: ${theme.tokens.colorMuted};
          --muted-foreground: ${theme.tokens.colorMutedForeground};
          --border: ${theme.tokens.colorBorder};
          --input: ${theme.tokens.colorBorder};
          --radius: ${theme.tokens.radius};
        }
      `,
      }}
    />
  );
}
