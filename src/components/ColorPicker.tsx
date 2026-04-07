import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  onReset: () => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ color, onChange, onReset }) => {
  const [inputValue, setInputValue] = useState(color.toUpperCase());
  const [aiDescription, setAiDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Sync local input with external color changes (color picker, reset, etc.)
  useEffect(() => {
    setInputValue(color.toUpperCase());
  }, [color]);

  const isValidHex = (hex: string) => /^#[0-9a-fA-F]{6}$/.test(hex);

  const handleApply = (val: string) => {
    if (isValidHex(val)) {
      onChange(val.toLowerCase());
    } else {
      // Rule 3: Empty or invalid value resets to default
      onChange('#e0e0e0');
      setInputValue('#E0E0E0');
    }
  };

  const handleAiSuggest = async () => {
    if (!aiDescription.trim()) return;
    setIsLoading(true);
    setError('');
    
    try {
      // Using process.env.GEMINI_API_KEY as per system instructions
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: `You are a color expert. The user wants a neumorphic design with the following style: "${aiDescription}". Respond with ONLY a hex color code (example: #a8c5da). No explanation, no text, just the hex code.`,
      });
      
      const suggestedColor = response.text?.trim();
      if (suggestedColor && /^#[0-9a-fA-F]{6}$/.test(suggestedColor)) {
        onChange(suggestedColor.toLowerCase());
        setAiDescription('');
      } else {
        // Try to extract hex if AI was chatty
        const match = suggestedColor?.match(/#[0-9a-fA-F]{6}/);
        if (match) {
          onChange(match[0].toLowerCase());
          setAiDescription('');
        } else {
          throw new Error('Invalid color format received');
        }
      }
    } catch (err) {
      console.error('AI Color Suggestion Error:', err);
      setError('Could not get suggestion. Try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <section style={{
        alignItems:   'center',
        color:        'var(--textColor)',
        display:      'flex',
        fontWeight:   700,
        gap:          '8px',
        fontSize:     '0.875rem',
      }}>
        <label style={{ whiteSpace: 'nowrap' }}>Pick a color</label>

        {/* Quadrado de cor clicável */}
        <section style={{
          position:        'relative',
          width:           '28px',
          height:          '28px',
          borderRadius:    '4px',
          border:          '1px solid rgba(0,0,0,0.2)',
          backgroundColor: color,
          cursor:          'pointer',
          flexShrink:      0,
          overflow:        'hidden',
        }}>
          <input
            type="color"
            value={color}
            onChange={(e) => onChange(e.target.value)}
            style={{
              position: 'absolute',
              inset:    '-4px',
              width:    'calc(100% + 8px)',
              height:   'calc(100% + 8px)',
              opacity:  0,
              cursor:   'pointer',
            }}
          />
        </section>

        <span>or</span>

        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            const val = e.target.value;
            // Rule 1: Only update local state while typing, don't apply to site
            if (val === '' || /^#[0-9a-fA-F]{0,6}$/.test(val)) {
              setInputValue(val.toUpperCase());
            }
          }}
          onKeyDown={(e) => {
            // Rule 2: Apply on Enter
            if (e.key === 'Enter') {
              handleApply(inputValue);
            }
          }}
          onBlur={() => {
            // Rule 2 & 3: Apply on Blur
            handleApply(inputValue);
          }}
          style={{
            width:       '100px',
            height:      '32px',
            padding:     '0 8px',
            borderRadius:'4px',
            border:      '1px solid rgba(0,0,0,0.2)',
            background:  'var(--bg-color)',
            color:       'var(--textColor)',
            fontFamily:  'monospace',
            fontWeight:  700,
            fontSize:    '0.875rem',
            outline:     'none',
          }}
          placeholder="#E0E0E0"
          maxLength={7}
        />

        {color.toLowerCase() !== '#e0e0e0' && (
          <button
            type="button"
            onClick={onReset}
            style={{
              marginLeft:   'auto',
              background:   'var(--bg-color)',
              boxShadow:    '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)',
              border:       'none',
              borderRadius: '8px',
              padding:      '6px 12px',
              color:        'var(--textColor)',
              fontSize:     '0.75rem',
              fontWeight:   700,
              cursor:       'pointer',
              transition:   'all 0.2s ease',
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.boxShadow = 'inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.boxShadow = '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)';
            }}
          >
            Reset
          </button>
        )}
      </section>

      {/* AI Color Suggestion Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ opacity: 0.6, fontWeight: 700, fontSize: '0.875rem', color: 'var(--textColor)' }}>
          AI Color Suggestion
        </label>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            placeholder="Describe a style... (e.g. dark elegant)"
            value={aiDescription}
            onChange={(e) => setAiDescription(e.target.value)}
            style={{
              flex: 1,
              height: '32px',
              padding: '0 8px',
              borderRadius: '4px',
              border: '1px solid rgba(0,0,0,0.2)',
              background: 'var(--bg-color)',
              color: 'var(--textColor)',
              fontSize: '0.875rem',
              outline: 'none',
            }}
          />
          <button
            onClick={handleAiSuggest}
            disabled={isLoading}
            style={{
              background: 'var(--textColor)',
              color: 'var(--textColorOpposite)',
              borderRadius: '6px',
              padding: '6px 12px',
              fontSize: '12px',
              fontWeight: 700,
              border: 'none',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              opacity: isLoading ? 0.7 : 1,
              whiteSpace: 'nowrap',
            }}
          >
            {isLoading ? 'Loading...' : 'Suggest with AI'}
          </button>
        </div>
        {error && <span style={{ color: 'red', fontSize: '10px', fontWeight: 700 }}>{error}</span>}
      </section>
    </div>
  );
};
