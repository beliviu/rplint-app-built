import React, { createContext, useState, useContext, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const deviceTheme = useColorScheme();
  const [theme, setTheme] = useState(deviceTheme || 'light');

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem('theme');
        if (savedTheme) {
          setTheme(savedTheme);
        }
      } catch (error) {
        console.error('Failed to load theme:', error);
      }
    };
    loadTheme();
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    try {
      await AsyncStorage.setItem('theme', newTheme);
    } catch (error) {
      console.error('Failed to save theme:', error);
    }
  };

  const colors = {
    light: {
      primary: '#0D92F4',
      secondary: '#0D92F4',
      background: '#f5f7fa',
      card: '#ffffff',
      text: '#000000',
      border: '#dddddd',
      shadow: '#000000',
      error: '#f44336',
      success: '#4CAF50',
      warning: '#FFD700',
      info: '#2196F3',
    },
    dark: {
      primary: '#0D92F4',
      secondary: '#0D92F4',
      background: '#121212',
      card: '#1e1e1e',
      text: '#ffffff',
      border: '#333333',
      shadow: '#ffffff',
      error: '#cf6679',
      success: '#81C784',
      warning: '#FFB300',
      info: '#64B5F6',
    },
  };

  const currentColors = colors[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors: currentColors }}>
      {children}
    </ThemeContext.Provider>
  );
};