import { useMemo } from 'react';
import { useTheme } from './ThemeContext';
import colors from './colors'; // Sesuaikan path dengan lokasi colors.js

export const useThemedStyles = (styleFunction) => {
  const { isDarkMode } = useTheme();
  
  const theme = useMemo(() => {
    return isDarkMode ? colors.dark : colors.light;
  }, [isDarkMode]);

  const styles = useMemo(() => {
    return styleFunction(theme, isDarkMode);
  }, [theme, isDarkMode, styleFunction]);

  return { styles, theme, isDarkMode };
};