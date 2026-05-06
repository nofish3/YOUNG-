interface MascotProps {
  variant?: 'default' | 'wave' | 'newspaper' | 'sleep' | 'checklist' | 'meditate' | 'happy';
  size?: number;
  className?: string;
}

export function Mascot({ variant = 'default', size = 120, className = '' }: MascotProps) {
  return (
    <svg
      width={size}
      height={size * 1.2}
      viewBox="0 0 100 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Leaf sprouts */}
      <ellipse cx="44" cy="10" rx="5" ry="11" fill="#4E9B58" transform="rotate(-20 44 10)" />
      <ellipse cx="52" cy="7" rx="5" ry="12" fill="#5AAD64" transform="rotate(5 52 7)" />
      <ellipse cx="59" cy="10" rx="4" ry="9" fill="#4E9B58" transform="rotate(20 59 10)" />

      {/* Head */}
      <ellipse cx="50" cy="52" rx="36" ry="38" fill="#F8EFE0" />

      {/* Outer eye circles */}
      <circle cx="37" cy="48" r="9" fill="#2C2C2C" />
      <circle cx="63" cy="48" r="9" fill="#2C2C2C" />
      {/* Eye shine */}
      <circle cx="39.5" cy="45.5" r="3" fill="white" />
      <circle cx="65.5" cy="45.5" r="3" fill="white" />
      <circle cx="38" cy="49" r="1.2" fill="white" />
      <circle cx="64" cy="49" r="1.2" fill="white" />

      {/* Rosy cheeks */}
      <ellipse cx="28" cy="57" rx="9" ry="6" fill="#F5AAAA" opacity="0.45" />
      <ellipse cx="72" cy="57" rx="9" ry="6" fill="#F5AAAA" opacity="0.45" />

      {/* Nose */}
      <ellipse cx="50" cy="57" rx="2.5" ry="1.8" fill="#D4A899" opacity="0.7" />

      {/* Mouth */}
      {variant === 'sleep' ? (
        <path d="M42 63 Q50 67 58 63" stroke="#2C2C2C" strokeWidth="2" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M41 63 Q50 72 59 63" stroke="#2C2C2C" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      )}

      {/* Body */}
      <path d="M14 95 Q14 78 50 78 Q86 78 86 95 L88 120 L12 120 Z" fill="#5B9E6A" />

      {/* Outfit details - collar/buttons */}
      <path d="M44 78 L50 90 L56 78" fill="#4A8A57" />

      {/* Left arm */}
      {variant === 'wave' ? (
        <ellipse cx="12" cy="85" rx="7" ry="14" fill="#5B9E6A" transform="rotate(-40 12 85)" />
      ) : variant === 'newspaper' ? (
        <>
          <ellipse cx="12" cy="88" rx="7" ry="14" fill="#5B9E6A" transform="rotate(-15 12 88)" />
          {/* Newspaper */}
          <rect x="62" y="72" width="28" height="22" rx="3" fill="#F5F0E0" />
          <line x1="65" y1="78" x2="86" y2="78" stroke="#A9B5A0" strokeWidth="1.5" />
          <line x1="65" y1="82" x2="82" y2="82" stroke="#A9B5A0" strokeWidth="1.2" />
          <line x1="65" y1="86" x2="84" y2="86" stroke="#A9B5A0" strokeWidth="1.2" />
          <text x="68" y="76" fontSize="4" fill="#355B4E" fontWeight="bold">养生日报</text>
        </>
      ) : variant === 'checklist' ? (
        <>
          <ellipse cx="84" cy="86" rx="7" ry="14" fill="#5B9E6A" transform="rotate(15 84 86)" />
          {/* Clipboard */}
          <rect x="60" y="72" width="22" height="28" rx="3" fill="#F5F0E0" />
          <rect x="64" y="69" width="14" height="5" rx="2" fill="#5B9E6A" />
          <line x1="64" y1="78" x2="78" y2="78" stroke="#A9B5A0" strokeWidth="1.2" />
          <path d="M64 83 L66 85 L70 80" stroke="#5B9E6A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <line x1="64" y1="88" x2="78" y2="88" stroke="#A9B5A0" strokeWidth="1.2" />
          <path d="M64 93 L66 95 L70 90" stroke="#5B9E6A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </>
      ) : variant === 'meditate' ? (
        <>
          {/* Cloud */}
          <ellipse cx="50" cy="112" rx="35" ry="10" fill="white" opacity="0.8" />
          <ellipse cx="32" cy="109" rx="14" ry="8" fill="white" opacity="0.8" />
          <ellipse cx="68" cy="109" rx="14" ry="8" fill="white" opacity="0.8" />
        </>
      ) : (
        <ellipse cx="13" cy="88" rx="7" ry="14" fill="#5B9E6A" transform="rotate(-15 13 88)" />
      )}

      {/* Right arm */}
      {variant !== 'checklist' && variant !== 'newspaper' && variant !== 'meditate' && (
        <ellipse cx="87" cy="88" rx="7" ry="14" fill="#5B9E6A" transform="rotate(15 87 88)" />
      )}
      {variant === 'meditate' && (
        <>
          {/* Crossed legs for meditation */}
          <ellipse cx="15" cy="100" rx="16" ry="7" fill="#5B9E6A" transform="rotate(-10 15 100)" />
          <ellipse cx="85" cy="100" rx="16" ry="7" fill="#5B9E6A" transform="rotate(10 85 100)" />
        </>
      )}
    </svg>
  );
}
