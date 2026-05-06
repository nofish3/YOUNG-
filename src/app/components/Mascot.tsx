import { CSSProperties } from 'react';
import { appAssets } from '../assets';

interface MascotProps {
  variant?: 'default' | 'wave' | 'newspaper' | 'sleep' | 'checklist' | 'meditate' | 'happy';
  size?: number;
  className?: string;
  style?: CSSProperties;
  alt?: string;
}

const variantMap = {
  default: appAssets.mascotDefault,
  wave: appAssets.mascotDefault,
  newspaper: appAssets.mascotNewspaper,
  sleep: appAssets.mascotDefault,
  checklist: appAssets.mascotDefault,
  meditate: appAssets.mascotDefault,
  happy: appAssets.mascotDefault,
} as const;

export function Mascot({ variant = 'default', size = 120, className = '', style, alt = '小养' }: MascotProps) {
  return (
    <img
      src={variantMap[variant]}
      alt={alt}
      className={className}
      style={{
        width: size,
        height: 'auto',
        objectFit: 'contain',
        display: 'block',
        ...style,
      }}
    />
  );
}
