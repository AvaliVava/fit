import React from 'react';

// Define the props for the Switch component
interface SwitchProps {
  id: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  className?: string;
}

// CRITICAL: Ensure this is a named export 'export const Switch'
export const Switch: React.FC<SwitchProps> = ({ id, checked, onCheckedChange, className = '' }) => {
  return (
    <button
      id={id}
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      // Base switch container styles (Primary color when checked, muted when unchecked)
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background ${
        checked ? 'bg-primary' : 'bg-muted-foreground/50'
      } ${className}`}
      data-state={checked ? 'checked' : 'unchecked'}
    >
      <span className="sr-only">Toggle {id}</span>
      {/* The thumb (the circle that slides) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
};