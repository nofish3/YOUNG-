import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #C8E6C9 0%, #A5D6A7 50%, #B2DFDB 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      {/* Phone frame */}
      <div
        style={{
          width: 'min(390px, 100vw)',
          height: 'min(844px, 100vh)',
          borderRadius: 'clamp(0px, 4vw, 44px)',
          background: '#EAF3EE',
          boxShadow: '0 30px 80px rgba(0,0,0,0.3), 0 0 0 10px #1C1C1E, 0 0 0 12px #3A3A3C',
          overflow: 'hidden',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Dynamic Island */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '120px',
            height: '34px',
            background: '#1C1C1E',
            borderRadius: '20px',
            zIndex: 50,
            pointerEvents: 'none',
          }}
        />

        {/* Content area - fills remaining space */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <RouterProvider router={router} />
        </div>
      </div>
    </div>
  );
}
