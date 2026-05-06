import { useEffect, useState } from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';

const FRAME_WIDTH = 393;
const FRAME_HEIGHT = 852;
const FRAME_PADDING = 24;

export default function App() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const availableWidth = window.innerWidth - FRAME_PADDING * 2;
      const availableHeight = window.innerHeight - FRAME_PADDING * 2;
      const nextScale = Math.min(availableWidth / FRAME_WIDTH, availableHeight / FRAME_HEIGHT, 1);
      setScale(nextScale > 0 ? nextScale : 1);
    };

    updateScale();
    window.addEventListener('resize', updateScale);

    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(180deg, #EAF3EE 0%, #F7FBF8 100%)',
        padding: `${FRAME_PADDING}px`,
        overflow: 'auto',
      }}
    >
      <div
        style={{
          width: `${FRAME_WIDTH}px`,
          height: `${FRAME_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          flex: '0 0 auto',
        }}
      >
        <div
          style={{
            width: `${FRAME_WIDTH}px`,
            height: `${FRAME_HEIGHT}px`,
            background: '#EDF5EF',
            borderRadius: '34px',
            overflow: 'hidden',
            boxShadow: '0 24px 60px rgba(53,91,78,0.14)',
            position: 'relative',
          }}
        >
          <RouterProvider router={router} />
        </div>
      </div>
    </div>
  );
}
