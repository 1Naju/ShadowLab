import React from 'react';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}

export const Slider: React.FC<SliderProps> = ({ label, value, min, max, step = 1, onChange }) => {
  return (
    <section style={{
      alignItems:   'center',
      color:        'var(--textColor)',
      display:      'flex',
      fontWeight:   700,
      marginBottom: '20px',
      gap:          '12px',
      fontSize:     '0.875rem',
    }}>
      <label style={{ width: '70px', flexShrink: 0 }}>{label}</label>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          flex:       1,
          height:     '4px',
          appearance: 'none',
          background: 'var(--textColor)',
          borderRadius: '999px',
          outline:    'none',
          cursor:     'pointer',
          opacity:    0.8,
        }}
      />

      <style>{`
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          background: var(--textColor);
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
        input[type=range]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: var(--textColor);
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
      `}</style>

      <span style={{ width: '40px', textAlign: 'right', flexShrink: 0 }}>
        {value}
      </span>
    </section>
  );
};
