import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { Bookmark, X, Trash2 } from 'lucide-react';

interface FavoriteItem {
  id: string;
  color: string;
  size: number;
  radius: number;
  distance: number;
  intensity: number;
  blur: number;
  shape: string;
  lightSource: string;
  cssCode: string;
  savedAt: number;
}

interface FavoritesListProps {
  user: User | null;
  onSelect: (design: any) => void;
}

export const FavoritesList: React.FC<FavoritesListProps> = ({ user, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  const loadFavorites = () => {
    const data = JSON.parse(localStorage.getItem('shadowlab-favorites') || '[]');
    setFavorites(data);
  };

  useEffect(() => {
    loadFavorites();
    
    // Listen for custom event to update list when a new favorite is saved
    const handleUpdate = () => loadFavorites();
    window.addEventListener('shadowlab-favorites-updated', handleUpdate);
    return () => window.removeEventListener('shadowlab-favorites-updated', handleUpdate);
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = favorites.filter(fav => fav.id !== id);
    localStorage.setItem('shadowlab-favorites', JSON.stringify(updated));
    setFavorites(updated);
  };

  const toggleSidebar = () => setIsOpen(!isOpen);

  const sidebarStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    right: isOpen ? 0 : '-100%',
    width: 'min(350px, 100%)',
    height: '100vh',
    background: 'var(--bg-color)',
    boxShadow: '-10px 0 30px rgba(0,0,0,0.1)',
    zIndex: 1000,
    transition: 'right 0.3s ease-in-out',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px',
    overflowY: 'auto',
  };

  const fabStyle: React.CSSProperties = {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    background: 'var(--bg-color)',
    boxShadow: '4px 4px 10px var(--shadow-dark), -4px -4px 10px var(--shadow-light)',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    zIndex: 999,
    color: 'var(--textColor)',
    transition: 'all 0.2s ease',
  };

  return (
    <>
      <button 
        style={fabStyle} 
        onClick={toggleSidebar}
        onMouseDown={(e) => {
          e.currentTarget.style.boxShadow = 'inset 2px 2px 5px var(--shadow-dark), inset -2px -2px 5px var(--shadow-light)';
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.boxShadow = '4px 4px 10px var(--shadow-dark), -4px -4px 10px var(--shadow-light)';
        }}
      >
        <Bookmark size={24} />
      </button>

      <div style={sidebarStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ color: 'var(--textColor)', margin: 0, fontSize: '1.25rem', fontWeight: 700 }}>Your Favorites</h3>
          <button 
            onClick={toggleSidebar} 
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              color: 'var(--textColor)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px',
              borderRadius: '50%',
              boxShadow: '2px 2px 5px var(--shadow-dark), -2px -2px 5px var(--shadow-light)'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {!user ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--textColor)', opacity: 0.7 }}>
            <p>Sign in to see your saved designs</p>
          </div>
        ) : favorites.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--textColor)', opacity: 0.7 }}>
            <p>No favorites saved yet.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {favorites.map((fav) => (
              <div 
                key={fav.id}
                onClick={() => onSelect(fav)}
                style={{
                  padding: '16px',
                  borderRadius: '16px',
                  background: 'var(--bg-color)',
                  boxShadow: '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  position: 'relative',
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: fav.color,
                  boxShadow: `3px 3px 6px rgba(0,0,0,0.1), -3px -3px 6px rgba(255,255,255,0.5)`,
                  flexShrink: 0
                }} />
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ color: 'var(--textColor)', fontWeight: 700, fontSize: '0.875rem' }}>{fav.color.toUpperCase()}</div>
                  <div style={{ color: 'var(--textColor)', fontSize: '0.75rem', opacity: 0.6 }}>
                    {new Date(fav.savedAt).toLocaleDateString()}
                  </div>
                </div>
                <button 
                  onClick={(e) => handleDelete(fav.id, e)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#ff4d4d',
                    padding: '8px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255, 77, 77, 0.1)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};
