import { themes, type ThemeConfig } from './theme-config';

export function getTheme(themeId: string | null | undefined): ThemeConfig {
  if (!themeId || !themes[themeId]) {
    return themes['modern-clean'];
  }
  return themes[themeId];
}
