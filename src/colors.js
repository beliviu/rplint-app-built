const lightTheme = {
  primary: '#0D92F4',
  secondary: '#667eea',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  divider: '#F3F4F6',
  shadow: '#000000',
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
};

const darkTheme = {
  primary: '#60A5FA',
  secondary: '#818CF8',
  background: '#111827',
  surface: '#1F2937',
  card: '#374151',
  text: '#F9FAFB',
  textSecondary: '#D1D5DB',
  border: '#4B5563',
  divider: '#374151',
  shadow: '#000000',
  success: '#34D399',
  error: '#F87171',
  warning: '#FBBF24',
  info: '#60A5FA',
};

const colors = {
  light: lightTheme,
  dark: darkTheme,
  // Backward compatibility
  primary: lightTheme.primary,
  secondary: lightTheme.secondary,
};

export default colors;