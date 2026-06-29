/* src/context/ThemeContext.jsx */
import React, { createContext, useContext, useState } from 'react';

const ThemeConfigContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState({
    primaryColor: '#FFD000',
    secondaryColor: '#D62828',
    backgroundColor: '#0D0D0D',
    cardColor: '#1A1A1A',
    textColor: '#FFFFFF',
    textMutedColor: '#A0A0A0',
    glassmorphism: true,
    animationSpeed: 'normal', // fast, normal, slow
  });

  // Provide utility methods if needed in future (like toggling specific highlights)
  const updateThemeConfig = (newConfig) => {
    setTheme((prev) => ({ ...prev, ...newConfig }));
  };

  return (
    <ThemeConfigContext.Provider value={{ theme, updateThemeConfig }}>
      {children}
    </ThemeConfigContext.Provider>
  );
};

export const useThemeConfig = () => {
  const context = useContext(ThemeConfigContext);
  if (!context) {
    throw new Error('useThemeConfig must be used within a ThemeProvider');
  }
  return context;
};
