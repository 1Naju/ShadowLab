import React, { useState } from 'react';

interface ToolCardProps {
  title: string;
  link: string;
  imgSrc: string;
  alt: string;
}

const ToolCard: React.FC<ToolCardProps> = ({ title, link, imgSrc, alt }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <a 
      href={link} 
      target="_blank" 
      rel="noopener noreferrer"
      className="p-4 rounded-2xl neu-flat flex flex-col hover:scale-105 transition-transform"
      style={{ color: 'var(--textColor)', textDecoration: 'none', border: '1px solid #000000' }}
    >
      <div style={{ 
        width: '100%', 
        aspectRatio: '16/9', 
        marginBottom: '1rem',
        borderRadius: '12px',
        overflow: 'hidden',
        background: 'linear-gradient(145deg, var(--shadow-light), var(--shadow-dark))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {!imgError ? (
          <img 
            src={imgSrc} 
            alt={alt} 
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: '12px'
            }}
          />
        ) : (
          <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            textAlign: 'center'
          }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', opacity: 0.5 }}>{title}</span>
            <span style={{ fontSize: '0.75rem', opacity: 0.3 }}>Image failed to load</span>
          </div>
        )}
      </div>
      <span className="font-bold text-lg">{title}</span>
    </a>
  );
};

export const MoreTools: React.FC = () => {
  const tools = [
    { title: "Glassmorphism Generator", link: "https://glassmorphism.com" },
    { title: "Hype4 Academy", link: "https://hype4.academy" },
    { title: "Neumorphism UI Kit", link: "https://neumorphism.io" },
    { title: "The UI Design Book", link: "https://designingui.com" },
    { title: "UI Design Course", link: "https://hype4.academy" },
    { title: "Hype4.com", link: "https://hype4.com" },
  ];

  return (
    <section className="w-full max-w-5xl mx-auto my-16 px-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-8" style={{ color: 'var(--textColor)' }}>More tools</h2>
      
      {/* Featured Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
        <ToolCard 
          title="Uiverse.io"
          link="https://uiverse.io"
          imgSrc="https://imagedelivery.net/KMb5EadhEKC1gAE0LkjL1g/c802e23e-4d13-44ef-a2fe-46c467571900/public"
          alt="Uiverse.io - Open-source UI elements"
        />
        <ToolCard 
          title="Cssbuttons.io"
          link="https://cssbuttons.io"
          imgSrc="https://imagedelivery.net/KMb5EadhEKC1gAE0LkjL1g/cb814b9d-45f8-46f5-3108-91e511990200/public"
          alt="Cssbuttons.io - Collection of CSS buttons"
        />
      </section>

      {/* Other Links */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool, i) => (
          <a 
            key={i}
            href={tool.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-6 rounded-2xl neu-flat flex items-center justify-center text-center hover:scale-105 transition-transform"
            style={{ color: 'var(--textColor)', textDecoration: 'none', border: '1px solid #000000' }}
          >
            <span className="font-bold">{tool.title}</span>
          </a>
        ))}
      </section>
    </section>
  );
};
