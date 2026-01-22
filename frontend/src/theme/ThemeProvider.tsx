import React, { createContext, useContext, ReactNode } from 'react';
import { theme, Theme } from './theme';

interface ThemeContextType {
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  return (
    <ThemeContext.Provider value={{ theme }}>
      <style>{`
        :root {
          --color-primary: ${theme.colors.primary.main};
          --color-primary-light: ${theme.colors.primary.light};
          --color-primary-dark: ${theme.colors.primary.dark};
          --color-secondary: ${theme.colors.secondary.main};
          --color-success: ${theme.colors.status.success};
          --color-warning: ${theme.colors.status.warning};
          --color-error: ${theme.colors.status.error};
          --color-info: ${theme.colors.status.info};
          --spacing-xs: ${theme.spacing.xs};
          --spacing-sm: ${theme.spacing.sm};
          --spacing-md: ${theme.spacing.md};
          --spacing-lg: ${theme.spacing.lg};
          --spacing-xl: ${theme.spacing.xl};
          --border-radius-md: ${theme.borderRadius.md};
          --border-radius-lg: ${theme.borderRadius.lg};
        }
        
        * {
          box-sizing: border-box;
        }
        
        body {
          font-family: ${theme.typography.fontFamily.primary};
          color: ${theme.colors.text.primary};
          background-color: ${theme.colors.background.default};
          margin: 0;
          padding: 0;
        }
      `}</style>
      {children}
    </ThemeContext.Provider>
  );
};

