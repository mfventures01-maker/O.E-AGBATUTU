
import React from 'react';
import { InputType } from '../types';

interface QuestionFieldProps {
  type: InputType;
  value: any;
  onChange: (value: any) => void;
  options?: string[];
  isValid?: boolean;
}

const QuestionField: React.FC<QuestionFieldProps> = ({ type, value, onChange, options, isValid }) => {
  const inputBaseClasses = `w-full bg-transparent border-b-2 outline-none text-2xl py-4 transition-all font-light placeholder:text-white/10 ${
    isValid === false ? 'border-red-500/50 text-red-200' : 'border-white/20 focus:border-[#C8A951]'
  }`;

  if (type === 'text' || type === 'email' || type === 'tel') {
    return (
      <input
        type={type}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        autoFocus
        className={inputBaseClasses}
        placeholder={
          type === 'email' ? 'e.g., principal@agbatutu.com' : 
          type === 'tel' ? 'e.g., +234 800 000 0000' : 'Enter response...'
        }
      />
    );
  }

  if (type === 'number') {
    return (
      <input
        type="number"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        autoFocus
        className={`${inputBaseClasses} text-3xl max-w-[200px]`}
        placeholder="YYYY"
      />
    );
  }

  if (type === 'paragraph') {
    return (
      <textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        autoFocus
        rows={4}
        className={`w-full bg-white/5 border outline-none text-lg p-6 transition-all font-light rounded-sm resize-none ${
          isValid === false ? 'border-red-500/50 ring-1 ring-red-500/20' : 'border-white/10 focus:border-[#C8A951]'
        }`}
        placeholder="Provide a detailed response..."
      />
    );
  }

  if (type === 'radio') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options?.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`text-left p-4 border transition-all duration-300 ${
              value === option 
                ? 'bg-gold/10 border-gold text-white' 
                : 'border-white/10 text-white/60 hover:border-white/30 hover:text-white'
            }`}
          >
            <span className="text-sm font-light tracking-wide">{option}</span>
          </button>
        ))}
      </div>
    );
  }

  if (type === 'multi-select') {
    const selected = (value as string[]) || [];
    const toggle = (option: string) => {
      if (selected.includes(option)) {
        onChange(selected.filter((s) => s !== option));
      } else {
        onChange([...selected, option]);
      }
    };

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {options?.map((option) => (
          <button
            key={option}
            onClick={() => toggle(option)}
            className={`text-left p-3 border transition-all duration-300 text-xs ${
              selected.includes(option)
                ? 'bg-gold/10 border-gold text-white'
                : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    );
  }

  return null;
};

export default QuestionField;
