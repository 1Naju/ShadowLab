import { useState, useEffect } from 'react';
import { Lightbulb } from 'lucide-react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './firebase';
import { Layout } from './components/Layout';
import { ControlPanel } from './components/ControlPanel';
import { UIElementsGallery } from './components/UIElementsGallery';
import { MoreTools } from './components/MoreTools';
import { Footer } from './components/Footer';
import { AuthButton } from './components/AuthButton';
import { FavoritesList } from './components/FavoritesList';

const DEFAULT_STATE = {
  color: '#e0e0e0',
  size: 150,
  radius: 50,
  distance: 20,
  intensity: 0.15,
  blur: 60,
  shape: 'flat',
  lightSource: 'top-left'
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [state, setState] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash.replace('#', '');
    
    return {
      color: params.get('color') ? `#${params.get('color')}` : (hash && hash.length === 6 ? `#${hash}` : DEFAULT_STATE.color),
      size: params.get('size') ? Number(params.get('size')) : DEFAULT_STATE.size,
      radius: params.get('radius') ? Number(params.get('radius')) : DEFAULT_STATE.radius,
      distance: params.get('distance') ? Number(params.get('distance')) : DEFAULT_STATE.distance,
      intensity: params.get('intensity') ? Number(params.get('intensity')) : DEFAULT_STATE.intensity,
      blur: params.get('blur') ? Number(params.get('blur')) : DEFAULT_STATE.blur,
      shape: params.get('shape') || DEFAULT_STATE.shape,
      lightSource: params.get('light') || DEFAULT_STATE.lightSource,
    };
  });

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleReset = () => {
    setState(DEFAULT_STATE);
  };

  const handleSelectFavorite = (design: any) => {
    setState({
      color: design.color,
      size: design.size,
      radius: design.radius,
      distance: design.distance,
      intensity: design.intensity,
      blur: design.blur,
      shape: design.shape,
      lightSource: design.lightSource,
    });
  };

  const colorLuminance = (hex: string, lum: number) => {
    hex = String(hex).replace(/[^0-9a-f]/gi, '');
    if (hex.length < 6) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    lum = lum || 0;
    let rgb = '#', c, i;
    for (i = 0; i < 3; i++) {
      c = parseInt(hex.substr(i * 2, 2), 16);
      c = Math.round(Math.min(Math.max(0, c + (c * lum)), 255)).toString(16);
      rgb += ('00' + c).substr(c.length);
    }
    return rgb;
  };

  const getTextColor = (hex: string) => {
    hex = hex.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? '#001f3f' : '#ffffff';
  };

  useEffect(() => {
    const root = document.documentElement;
    const dark = colorLuminance(state.color, -0.15);
    const light = colorLuminance(state.color, 0.15);
    const textColor = getTextColor(state.color);
    root.style.setProperty('--baseColor', state.color);
    root.style.setProperty('--bg-color', state.color);
    root.style.setProperty('--shadow-dark', dark);
    root.style.setProperty('--shadow-light', light);
    root.style.setProperty('--dark-color', dark);
    root.style.setProperty('--light-color', light);
    root.style.setProperty('--textColor', textColor);
    root.style.setProperty('--textColorOpposite', textColor === '#ffffff' ? '#001f3f' : '#ffffff');
    
    // Update URL hash without jumping
    window.history.replaceState(null, '', `#${state.color.replace('#', '')}`);
  }, [state.color]);

  const handleCopy = () => {
    navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getShadowOffsets = () => {
    const d = state.distance;
    switch (state.lightSource) {
      case 'top-left':    return { x: d,  y: d  };
      case 'top':         return { x: 0,  y: d  };
      case 'top-right':   return { x: -d, y: d  };
      case 'left':        return { x: d,  y: 0  };
      case 'right':       return { x: -d, y: 0  };
      case 'bottom-left': return { x: d,  y: -d };
      case 'bottom':      return { x: 0,  y: -d };
      case 'bottom-right':return { x: -d, y: -d };
      default:            return { x: d,  y: d  };
    }
  };

  const offsets = getShadowOffsets();
  const darkColor  = colorLuminance(state.color, -state.intensity);
  const lightColor = colorLuminance(state.color,  state.intensity);
  const isPressed  = state.shape === 'pressed';
  const inset      = isPressed ? 'inset ' : '';

  const boxShadow = `${inset}${offsets.x}px ${offsets.y}px ${state.blur}px ${darkColor}, ${inset}${-offsets.x}px ${-offsets.y}px ${state.blur}px ${lightColor}`;

  const getBackground = () => {
    if (state.shape === 'concave') {
      return `linear-gradient(145deg, ${colorLuminance(state.color, -0.1)}, ${colorLuminance(state.color, 0.07)})`;
    }
    if (state.shape === 'convex') {
      return `linear-gradient(145deg, ${colorLuminance(state.color, 0.07)}, ${colorLuminance(state.color, -0.1)})`;
    }
    return state.color;
  };

  const cssCode = `border-radius: ${state.radius}px;\nbackground: ${getBackground()};\nbox-shadow: ${boxShadow};`;

  const spanStyle = (position: string) => {
    return {
      position: 'absolute' as const,
      width: '40px',
      height: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#001f3f',
      opacity: 1,
      cursor: 'pointer',
      zIndex: 10,
      transition: 'all 0.2s ease',
    };
  };

  return (
    <Layout>
      <div style={{ position: 'absolute', top: '24px', right: '24px', zIndex: 100 }}>
        <AuthButton user={user} />
      </div>
      <div className="title">
        <h1>ShadowLab</h1>
        <h2>Generate stunning shadow designs</h2>
      </div>
      <main className="flex flex-col lg:flex-row items-center lg:items-start justify-center w-full max-w-6xl mx-auto px-4 sm:px-6 gap-8 lg:gap-12 mb-12">
        {/* Coluna Esquerda: Preview */}
        <section className="relative w-full max-w-[500px] aspect-square flex items-center justify-center overflow-hidden shrink-0 rounded-[30px]" style={{ backgroundColor: state.color }}>
          <div onClick={() => setState(s => ({ ...s, lightSource: 'top-left' }))}
            style={{ ...spanStyle('top-left'), top: '15px', left: '15px' }}>
            <Lightbulb size={32} fill={state.lightSource === 'top-left' ? '#ffff00' : 'transparent'} strokeWidth={2.5} />
          </div>
          <div onClick={() => setState(s => ({ ...s, lightSource: 'top-right' }))}
            style={{ ...spanStyle('top-right'), top: '15px', right: '15px' }}>
            <Lightbulb size={32} fill={state.lightSource === 'top-right' ? '#ffff00' : 'transparent'} strokeWidth={2.5} />
          </div>
          <div onClick={() => setState(s => ({ ...s, lightSource: 'bottom-right' }))}
            style={{ ...spanStyle('bottom-right'), bottom: '15px', right: '15px' }}>
            <Lightbulb size={32} fill={state.lightSource === 'bottom-right' ? '#ffff00' : 'transparent'} strokeWidth={2.5} />
          </div>
          <div onClick={() => setState(s => ({ ...s, lightSource: 'bottom-left' }))}
            style={{ ...spanStyle('bottom-left'), bottom: '15px', left: '15px' }}>
            <Lightbulb size={32} fill={state.lightSource === 'bottom-left' ? '#ffff00' : 'transparent'} strokeWidth={2.5} />
          </div>

          <figure style={{
            width:        `${Math.min(state.size, 400)}px`, // Ensure it doesn't overflow on smaller screens
            height:       `${Math.min(state.size, 400)}px`,
            borderRadius: `${state.radius}px`,
            background:   getBackground(),
            boxShadow:    boxShadow,
            margin:       0,
            flexShrink:   0,
            maxWidth:     '80%', // Extra safety for mobile
            maxHeight:    '80%',
          }} />
        </section>

        {/* Coluna Direita: Controles */}
        <ControlPanel
          state={state}
          setState={setState}
          cssCode={cssCode}
          handleCopy={handleCopy}
          copied={copied}
          onReset={handleReset}
          user={user}
        />
      </main>

      <UIElementsGallery />
      <MoreTools />
      <Footer />
      <FavoritesList user={user} onSelect={handleSelectFavorite} />
    </Layout>
  );
}
