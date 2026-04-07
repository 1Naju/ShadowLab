import React, { useState } from 'react';
import { signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { LogIn, LogOut, AlertCircle } from 'lucide-react';

interface AuthButtonProps {
  user: User | null;
}

export const AuthButton: React.FC<AuthButtonProps> = ({ user }) => {
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user') {
        console.warn("Login popup was closed before completion.");
        return;
      }
      console.error("Error signing in with Google:", err);
      setError("Sign-in failed. Please check if popups are blocked.");
      setTimeout(() => setError(null), 5000);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const buttonStyle: React.CSSProperties = {
    background: 'var(--bg-color)',
    boxShadow: '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)',
    border: 'none',
    borderRadius: '12px',
    padding: '8px 16px',
    color: 'var(--textColor)',
    fontSize: '0.875rem',
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.2s ease',
  };

  if (user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img 
            src={user.photoURL || ''} 
            alt={user.displayName || 'User'} 
            style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%',
              boxShadow: '2px 2px 4px var(--shadow-dark), -2px -2px 4px var(--shadow-light)'
            }} 
          />
          <span style={{ color: 'var(--textColor)', fontWeight: 600, fontSize: '0.875rem' }}>
            {user.displayName}
          </span>
        </div>
        <button 
          onClick={handleLogout} 
          style={buttonStyle}
          onMouseDown={(e) => {
            e.currentTarget.style.boxShadow = 'inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light)';
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.boxShadow = '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)';
          }}
        >
          <LogOut size={16} />
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }}>
      <button 
        onClick={handleLogin} 
        style={buttonStyle}
        onMouseDown={(e) => {
          e.currentTarget.style.boxShadow = 'inset 2px 2px 4px var(--shadow-dark), inset -2px -2px 4px var(--shadow-light)';
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.boxShadow = '4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light)';
        }}
      >
        <LogIn size={16} />
        Sign in with Google
      </button>

      {error && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 8px)',
          right: 0,
          background: '#fee2e2',
          color: '#b91c1c',
          padding: '8px 12px',
          borderRadius: '8px',
          fontSize: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          whiteSpace: 'nowrap',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
          zIndex: 100,
        }}>
          <AlertCircle size={14} />
          {error}
        </div>
      )}
    </div>
  );
};
