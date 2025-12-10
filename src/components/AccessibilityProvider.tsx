"use client";
import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, ReactNode } from 'react';

// --- Configuration Constants ---
const LOCAL_STORAGE_KEY = 'fitforall_accessibility_settings';
const TEXT_SIZES_PX = [16, 18, 20, 24, 28, 32];
const DEFAULT_SIZE_INDEX = 3;

// --- Types ---
interface AccessibilityState {
    textSizeIndex: number;
    highContrastMode: boolean;
}

interface AccessibilityContextType extends AccessibilityState {
    setTextSizeIndex: (index: number) => void;
    setHighContrastMode: (mode: boolean) => void;
}

// --- Context ---
const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

// --- Hook to use the context ---
export const useAccessibility = () => {
    const context = useContext(AccessibilityContext);
    if (!context) {
        throw new Error('useAccessibility must be used within an AccessibilityProvider');
    }
    return context;
};

// --- Provider Component ---
interface AccessibilityProviderProps {
    children: ReactNode;
}

export const AccessibilityProvider: React.FC<AccessibilityProviderProps> = ({ children }) => {
    // 1. State Initialization: Read from localStorage on mount
    const [state, setState] = useState<AccessibilityState>(() => {
        if (typeof window !== 'undefined') {
            const savedSettings = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (savedSettings) {
                try {
                    return JSON.parse(savedSettings);
                } catch (e) {
                    console.error("Could not parse accessibility settings from localStorage", e);
                }
            }
        }
        // Default values
        return { 
            textSizeIndex: DEFAULT_SIZE_INDEX, 
            highContrastMode: false 
        };
    });

    // 2. Persist State to localStorage whenever it changes
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
        }
    }, [state]);

    // 3. Setter Functions
    const setTextSizeIndex = useCallback((index: number) => {
        setState(prevState => ({ ...prevState, textSizeIndex: index }));
    }, []);

    const setHighContrastMode = useCallback((mode: boolean) => {
        setState(prevState => ({ ...prevState, highContrastMode: mode }));
    }, []);
    
    // 4. CRITICAL: DOM Manipulation Effect for Text Size
    useEffect(() => {
        if (typeof document !== 'undefined') {
            const root = document.documentElement; // Target the <html> tag
            const newSize = TEXT_SIZES_PX[state.textSizeIndex] || TEXT_SIZES_PX[DEFAULT_SIZE_INDEX];
            // Sets the --app-base-font-size CSS variable
            root.style.setProperty('--app-base-font-size', `${newSize}px`);
        }
    }, [state.textSizeIndex]);

    // 5. CRITICAL: DOM Manipulation Effect for High Contrast Mode
    useEffect(() => {
        if (typeof document !== 'undefined') {
            const body = document.body; // Target the <body> tag
            const themeClass = 'high-contrast-theme';

            if (state.highContrastMode) {
                // Adds the class (which is styled in globals.css)
                body.classList.add(themeClass);
            } else {
                // Removes the class
                body.classList.remove(themeClass);
            }
        }
    }, [state.highContrastMode]);

    const contextValue = useMemo(() => ({
        ...state,
        setTextSizeIndex,
        setHighContrastMode,
    }), [state, setTextSizeIndex, setHighContrastMode]);

    return (
        <AccessibilityContext.Provider value={contextValue}>
            {children}
        </AccessibilityContext.Provider>
    );
};