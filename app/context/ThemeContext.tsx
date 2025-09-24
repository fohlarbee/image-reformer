import { Appearance, useColorScheme } from "react-native";
import React, { createContext, useContext, useState, useEffect } from "react";
import { useStorageState } from "../hooks/UseStorageState";

type ThemeType = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: ThemeType;
    currentTheme: 'light' | 'dark';
    setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>({
    theme: 'system',
    currentTheme: 'dark',
    setTheme: () => null,
});

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => { 
    const  systemColorScheme = useColorScheme() as 'light' | 'dark';
    const [[, storedTheme], setStoredTheme] = useStorageState('theme');
    const [theme, setThemeState] = useState<ThemeType>('system');
    const [currentTheme, setCurrentTheme] = useState<'light' | 'dark'>('dark');

    // Initialize the theme from storage or default to system
    useEffect(() => {
        if(storedTheme) {
            setThemeState(storedTheme as ThemeType);
        } else {
            setThemeState('system');
        }
    }, [storedTheme]);

    // Update currentTheme based on theme choice or system preference
    useEffect(() => {
        if(theme === 'system') {
            setCurrentTheme(systemColorScheme || 'dark');
        } else {
            setCurrentTheme(theme as 'light' | 'dark');
        }
    }, [theme, systemColorScheme]);

    // Listen for system theme chnages

    useEffect(() => {
        const subscription = Appearance.addChangeListener(({ colorScheme }) => {
            if (theme === 'system') {
                setCurrentTheme((colorScheme as 'light' | 'dark') || 'dark');
            } 
        });
        return () => subscription.remove();
    }, [theme]);
    
    // Update stored theme when theme changes

}