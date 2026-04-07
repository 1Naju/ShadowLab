import React from 'react';
import { Github, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer style={{ maxWidth: '1024px', margin: '6rem auto 4rem', padding: '0 1.5rem', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '4rem' }}>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <section>
          <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--textColor)' }}>About</h3>
          <p className="text-sm opacity-70" style={{ color: 'var(--textColor)', lineHeight: '1.6' }}>
            ShadowLab was created to help designers and developers generate beautiful CSS shadow code for neumorphic designs. It is a free tool and will always be.
          </p>
        </section>
        <section>
          <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--textColor)' }}>Contact</h3>
          <section className="flex flex-col gap-4">
            <a 
              href="https://github.com/1Naju" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--textColor)', fontWeight: 'bold', textDecoration: 'none' }}
            >
              <Github size={20} /> GitHub
            </a>
            <a 
              href="https://linkedin.com/in/ana-freitas07" 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--textColor)', fontWeight: 'bold', textDecoration: 'none' }}
            >
              <Linkedin size={20} /> LinkedIn
            </a>
          </section>
        </section>
      </section>
      <section className="mt-16 pt-8 border-t border-gray-300/20 text-center">
        <p className="text-xs opacity-50" style={{ color: 'var(--textColor)' }}>
          © 2026 ShadowLab. All rights reserved.
        </p>
      </section>
    </footer>
  );
};
