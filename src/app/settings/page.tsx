"use client";
import React from 'react';
import { useAccessibility } from "@/components/AccessibilityProvider";
// Assuming you use a shadcn/ui Switch component
import { Switch } from "@/components/ui/switch";

// --- Configuration Constants ---
const TEXT_SIZES_PX = [16, 18, 20, 24, 28, 32];
const DEFAULT_SIZE_INDEX = 3; 

// --- Reusable Component for Toggle Switch ---
interface SettingsToggleProps {
  label: string;
  checked: boolean;
  onChange: (newChecked: boolean) => void;
}

const SettingsToggle: React.FC<SettingsToggleProps> = ({ label, checked, onChange }) => (
    <div className="flex items-center justify-between py-2">
        <label className="text-foreground text-lg font-medium select-none" htmlFor={`toggle-${label.replace(/\s/g, '-')}`}>
            {label}
        </label>
        <Switch
            id={`toggle-${label.replace(/\s/g, '-')}`}
            checked={checked}
            onCheckedChange={onChange} // Calls the context setter
            className="data-[state=checked]:bg-primary"
        />
    </div>
);


// --- Main Settings Page Component ---

export default function SettingsPage() {
    // CRITICAL: Destructure all necessary state and setters
    const { 
        textSizeIndex, 
        setTextSizeIndex, 
        highContrastMode, 
        setHighContrastMode 
    } = useAccessibility();


    const handleTextSizeChange = (delta: number) => {
        const newIndex = Math.min(
            Math.max(0, textSizeIndex + delta),
            TEXT_SIZES_PX.length - 1
        );
        setTextSizeIndex(newIndex); // Call context setter
    };

    return (
        <div className="container mx-auto max-w-4xl py-12 px-4">
            <h1 className="text-3xl font-bold text-foreground">Accessibility Settings</h1>
            <p className="text-muted-foreground mb-10">Customize your view for the easiest reading experience.</p>
            
            <div className="space-y-12">
                {/* --- Text Size Adjustment --- */}
                <div className="card p-6">
                    <h2 className="text-xl font-semibold mb-2">Text Size Adjustment</h2>
                    <p className="text-muted-foreground mb-4">Adjust the size of the text across the entire application.</p>
                    <div className="flex space-x-4 flex-wrap gap-2">
                        
                        <button
                            onClick={() => handleTextSizeChange(-1)}
                            disabled={textSizeIndex === 0}
                            className={`btn large-target transition-colors ${textSizeIndex === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            A- (Smaller)
                        </button>
                        
                        <button
                            onClick={() => setTextSizeIndex(DEFAULT_SIZE_INDEX)}
                            disabled={textSizeIndex === DEFAULT_SIZE_INDEX}
                            className={`btn large-target transition-colors ${textSizeIndex === DEFAULT_SIZE_INDEX ? 'bg-secondary text-secondary-foreground' : 'bg-primary text-primary-foreground'}`}
                        >
                            Default Size
                        </button>

                        <button
                            onClick={() => handleTextSizeChange(1)}
                            disabled={textSizeIndex === TEXT_SIZES_PX.length - 1}
                            className={`btn large-target transition-colors ${textSizeIndex === TEXT_SIZES_PX.length - 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            A+ (Larger)
                        </button>
                    </div>
                    <p className="mt-4 text-sm text-center text-muted-foreground">
                        Current size: {TEXT_SIZES_PX[textSizeIndex]}px (Index: {textSizeIndex})
                    </p>
                </div>

                {/* --- High Contrast Mode --- */}
                <div className="card p-6">
                    <h2 className="text-xl font-semibold mb-2">High Contrast Mode</h2>
                    <p className="text-muted-foreground mb-4">Uses high contrast (Dark background, Light text) for maximum readability.</p>
                    
                    <SettingsToggle
                        label="Enable High Contrast"
                        checked={highContrastMode}
                        onChange={setHighContrastMode} // Call context setter
                    />
                </div>

                

            </div>
        </div>
    );
}