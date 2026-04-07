import React from 'react';
import { Eye, ExternalLink } from 'lucide-react';

interface ElementCardProps {
  title: string;
  author: string;
  views: string;
  preview: React.ReactNode;
  link: string;
}

const ElementCard: React.FC<ElementCardProps> = ({ title, author, views, preview, link }) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noopener noreferrer"
    className="p-6 rounded-[32px] neu-flat flex flex-col gap-4 hover:scale-[1.02] transition-transform group"
  >
    <section className="aspect-square rounded-2xl neu-pressed flex items-center justify-center overflow-hidden p-4">
      {preview}
    </section>
    <section className="flex flex-col gap-1">
      <section className="flex justify-between items-center">
        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{author}</span>
        <section className="flex items-center gap-1 text-gray-400">
          <Eye size={12} />
          <span className="text-[10px] font-bold">{views}</span>
        </section>
      </section>
      <section className="flex justify-between items-end mt-2">
        <h4 className="font-bold text-gray-700 text-sm">{title}</h4>
        <section className="flex items-center gap-1 text-gray-600 font-bold text-[10px] uppercase tracking-tighter group-hover:text-gray-900 transition-colors">
          Get code <ExternalLink size={10} />
        </section>
      </section>
    </section>
  </a>
);

export const UIElementsGallery: React.FC = () => {
  const elements = [
    { title: "Button",   link: "https://uiverse.io/buttons" },
    { title: "Switch",   link: "https://uiverse.io/switches" },
    { title: "Input",    link: "https://uiverse.io/inputs" },
    { title: "Checkbox", link: "https://uiverse.io/checkboxes" },
    { title: "Radio",    link: "https://uiverse.io/radio-buttons" },
    { title: "Search",   link: "https://uiverse.io/inputs" },
    { title: "Card",     link: "https://uiverse.io/cards" },
    { title: "Avatar",   link: "https://uiverse.io/elements" },
  ];

  return (
    <section className="w-full">
      {/* What is Neumorphism? */}
      <section className="w-full max-w-5xl mx-auto mt-24 mb-6 px-6 text-left">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--textColor)' }}>What is ShadowLab?</h2>
        <p className="text-sm sm:text-base opacity-80" style={{ color: 'var(--textColor)', lineHeight: '1.6' }}>
          Neumorphism is a visual design style that makes elements look like they are pushed through or extruded from the background. By combining two carefully calculated shadows — one dark and one light — it creates a realistic sense of depth and softness. With ShadowLab, you can explore this style instantly, adjusting shadows, shapes and colors in real time and copying the ready-to-use CSS code directly into your project.
        </p>
      </section>

      {/* UI Elements */}
      <section className="w-full max-w-5xl mx-auto my-16 px-6">
        <h2 className="text-2xl sm:text-3xl font-bold mb-8" style={{ color: 'var(--textColor)' }}>UI Elements</h2>
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {elements.map((el, i) => (
            <a 
              key={i}
              href={el.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-2xl neu-flat flex flex-col items-center justify-center gap-2 hover:scale-105 transition-transform"
              style={{ color: 'var(--textColor)', textDecoration: 'none', border: '1px solid #000000' }}
            >
              <span className="font-bold">{el.title}</span>
            </a>
          ))}
        </section>
      </section>
    </section>
  );
};
