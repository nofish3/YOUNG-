import { CSSProperties } from 'react';
import { useNavigate } from 'react-router';

type Hotspot = {
  top: string;
  left: string;
  width: string;
  height: string;
  to?: string;
  onClick?: () => void;
  ariaLabel: string;
  style?: CSSProperties;
};

interface ReferencePageProps {
  image: string;
  hotspots?: Hotspot[];
  contentScale?: number;
  contentTopOffset?: string;
}

export function ReferencePage({ image, hotspots = [], contentScale = 1, contentTopOffset = '0%' }: ReferencePageProps) {
  const navigate = useNavigate();

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          top: contentTopOffset,
          transform: `scale(${contentScale})`,
          transformOrigin: 'top center',
        }}
      >
        <img
          src={image}
          alt=""
          aria-hidden="true"
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            objectFit: 'cover',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        />

        {hotspots.map((hotspot) => (
          <button
            key={`${hotspot.ariaLabel}-${hotspot.top}-${hotspot.left}`}
            aria-label={hotspot.ariaLabel}
            onClick={() => {
              hotspot.onClick?.();
              if (hotspot.to) {
                navigate(hotspot.to);
              }
            }}
            style={{
              position: 'absolute',
              top: hotspot.top,
              left: hotspot.left,
              width: hotspot.width,
              height: hotspot.height,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              ...hotspot.style,
            }}
          />
        ))}
      </div>
    </div>
  );
}
