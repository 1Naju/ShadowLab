import React from 'react';

interface ShapeSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export const ShapeSelector: React.FC<ShapeSelectorProps> = ({ value, onChange }) => {
  const shapes = [
    {
      id: 'flat',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="12" viewBox="0 0 145 24" fill="none" stroke="currentColor">
          <path d="M0 22H7C15.2843 22 22 15.2843 22 7.00001V3C22 2.44772 22.4477 2 23 2H121C121.552 2 122 2.44772 122 3V7.00001C122 15.2843 128.716 22 137 22H145" strokeWidth="6"/>
        </svg>
      )
    },
    {
      id: 'concave',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="12" viewBox="0 0 145 24" fill="none" stroke="currentColor">
          <path d="M0 22H7C15.2843 22 22 15.2843 22 7.00001V3.39336C22 2.7091 22.6808 2.2299 23.3304 2.44485C59.2066 14.3156 85.7767 12.9047 120.7 2.39438C121.343 2.20072 122 2.67921 122 3.3512V7.00001C122 15.2843 128.716 22 137 22H145" strokeWidth="6"/>
        </svg>
      )
    },
    {
      id: 'convex',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="12" viewBox="0 0 145 33" fill="none" stroke="currentColor">
          <path d="M0 31H7C15.2843 31 22 24.2843 22 16V11.7329C22 11.2966 22.2898 10.9083 22.7061 10.7779C60.0722 -0.924818 84.913 -0.925978 121.302 10.7745C121.714 10.9071 122 11.2935 122 11.727V16C122 24.2843 128.716 31 137 31H145" strokeWidth="6"/>
        </svg>
      )
    },
    {
      id: 'pressed',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="12" viewBox="0 0 145 24" fill="none" stroke="currentColor">
          <path d="M0 2H22V21C22 21.5523 22.4477 22 23 22H121C121.552 22 122 21.5523 122 21V2H145" strokeWidth="6"/>
        </svg>
      )
    }
  ];

  return (
    <section style={{
      display:      'flex',
      borderRadius: '3px',
      overflow:     'hidden',
      width:        '100%',
      border:       '1px solid rgba(0,0,0,0.15)',
    }}>
      {shapes.map((shape, idx) => (
        <button
          key={shape.id}
          type="button"
          onClick={() => onChange(shape.id)}
          style={{
            flex:            1,
            padding:         '10px 0',
            display:         'flex',
            alignItems:      'center',
            justifyContent:  'center',
            border:          'none',
            borderRight:     idx < shapes.length - 1 ? '1px solid rgba(0,0,0,0.15)' : 'none',
            cursor:          'pointer',
            transition:      'background 0.2s, color 0.2s',
            background:      value === shape.id ? 'var(--textColor)' : 'var(--bg-color)',
            color:           value === shape.id ? 'var(--bg-color)'  : 'var(--textColor)',
          }}
        >
          {shape.icon}
        </button>
      ))}
    </section>
  );
};
