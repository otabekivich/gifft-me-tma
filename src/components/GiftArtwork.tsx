import React from 'react';

export const DeliveryTruckIcon: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
    <circle cx="48" cy="48" r="44" fill="#EEF4FF" />
    {/* Gift box on truck */}
    <rect x="20" y="31" width="28" height="24" rx="3" fill="#FF4B6E" />
    <rect x="31" y="31" width="6" height="24" fill="#FFE4E9" />
    <rect x="20" y="40" width="28" height="5" fill="#FFE4E9" />
    <path d="M34 31C31 26 26 27 28 31H34Z" stroke="#FF4B6E" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M34 31C37 26 42 27 40 31H34Z" stroke="#FF4B6E" strokeWidth="2.5" strokeLinecap="round" />
    {/* Truck cab */}
    <path d="M48 39H63L71 49V57H48V39Z" fill="#2563EB" />
    <path d="M52 43H61L66 49H52V43Z" fill="#DBEAFE" />
    {/* Chassis & wheels */}
    <rect x="18" y="55" width="55" height="4" rx="2" fill="#1E293B" />
    <circle cx="30" cy="61" r="5.5" fill="#1E293B" />
    <circle cx="30" cy="61" r="2.2" fill="#E2E8F0" />
    <circle cx="60" cy="61" r="5.5" fill="#1E293B" />
    <circle cx="60" cy="61" r="2.2" fill="#E2E8F0" />
  </svg>
);

export const CheckeredCatMascot: React.FC<{ className?: string }> = ({ className = 'w-40 h-40' }) => (
  <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
    {/* Shadow */}
    <ellipse cx="76" cy="144" rx="34" ry="7" fill="rgba(0,0,0,0.08)" />
    {/* Tail */}
    <path
      d="M95 122C112 122 118 106 112 96"
      stroke="#F59E0B"
      strokeWidth="10"
      strokeLinecap="round"
    />
    {/* Body */}
    <rect x="52" y="92" width="44" height="44" rx="20" fill="#FBBF24" stroke="#451A03" strokeWidth="3.5" />
    <ellipse cx="74" cy="116" rx="13" ry="15" fill="#FEF3C7" />
    {/* Feet */}
    <ellipse cx="62" cy="138" rx="9" ry="5.5" fill="#FBBF24" stroke="#451A03" strokeWidth="3" />
    <ellipse cx="86" cy="138" rx="9" ry="5.5" fill="#FBBF24" stroke="#451A03" strokeWidth="3" />
    {/* Ears */}
    <path d="M44 58L38 28L64 42Z" fill="#F59E0B" stroke="#451A03" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M104 58L110 28L84 42Z" fill="#F59E0B" stroke="#451A03" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M46 52L43 35L58 43Z" fill="#FDE68A" />
    <path d="M102 52L105 35L90 43Z" fill="#FDE68A" />
    {/* Head */}
    <ellipse cx="74" cy="68" rx="34" ry="29" fill="#FBBF24" stroke="#451A03" strokeWidth="3.5" />
    {/* Forehead stripes */}
    <path d="M74 39V49M66 41L68 48M82 41L80 48" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
    {/* Cheeks */}
    <ellipse cx="74" cy="77" rx="21" ry="15" fill="#FEF3C7" />
    {/* Eyes */}
    <circle cx="58" cy="66" r="6.5" fill="#291509" />
    <circle cx="56" cy="63.5" r="2.2" fill="#FFFFFF" />
    <circle cx="90" cy="66" r="6.5" fill="#291509" />
    <circle cx="88" cy="63.5" r="2.2" fill="#FFFFFF" />
    {/* Nose & Smile */}
    <path d="M71 73H77L74 77Z" fill="#F43F5E" />
    <path d="M68 81C70 84 74 84 74 80C74 84 78 84 80 81" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
    {/* Flag pole & checkered flag */}
    <line x1="98" y1="106" x2="114" y2="48" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
    <g transform="translate(113, 46) rotate(12)">
      <rect x="0" y="0" width="32" height="24" rx="2" fill="#FFFFFF" stroke="#451A03" strokeWidth="2.5" />
      <rect x="0" y="0" width="8" height="8" fill="#1F2937" />
      <rect x="16" y="0" width="8" height="8" fill="#1F2937" />
      <rect x="8" y="8" width="8" height="8" fill="#1F2937" />
      <rect x="24" y="8" width="8" height="8" fill="#1F2937" />
      <rect x="0" y="16" width="8" height="8" fill="#1F2937" />
      <rect x="16" y="16" width="8" height="8" fill="#1F2937" />
    </g>
    {/* Paw holding pole */}
    <circle cx="98" cy="103" r="7" fill="#FBBF24" stroke="#451A03" strokeWidth="3" />
  </svg>
);

export const GiftBox3D: React.FC<{
  boxColor?: string;
  ribbonColor?: string;
  lidOpen?: boolean;
  ribbonUntied?: boolean;
  className?: string;
}> = ({
  boxColor = '#2563EB',
  ribbonColor = '#FF4B7D',
  lidOpen = false,
  ribbonUntied = false,
  className = 'w-44 h-44',
}) => (
  <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
    {/* Shadow */}
    <ellipse cx="90" cy="154" rx="50" ry="11" fill="rgba(0,0,0,0.14)" />
    {/* Untied flat ribbon */}
    {ribbonUntied && (
      <g opacity="0.95">
        <path d="M35 148C55 138 125 138 145 148" stroke={ribbonColor} strokeWidth="9" strokeLinecap="round" />
        <path d="M60 158C75 134 105 134 120 158" stroke={ribbonColor} strokeWidth="9" strokeLinecap="round" />
      </g>
    )}
    {/* Box Base */}
    <rect x="46" y="76" width="88" height="72" rx="14" fill={boxColor} />
    <rect x="46" y="76" width="88" height="14" rx="6" fill="rgba(0,0,0,0.15)" />
    {!ribbonUntied && <rect x="82" y="76" width="16" height="72" fill={ribbonColor} />}

    {/* Box Lid */}
    <g
      style={{
        transform: lidOpen ? 'translate(22px, -36px) rotate(18deg)' : 'translate(0px, 0px)',
        transformOrigin: '130px 76px',
        transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <rect x="40" y="56" width="100" height="28" rx="11" fill={boxColor} />
      <rect x="40" y="56" width="100" height="10" rx="5" fill="rgba(255,255,255,0.16)" />
      {!ribbonUntied && (
        <>
          <rect x="82" y="56" width="16" height="28" fill={ribbonColor} />
          {/* Bow */}
          <path
            d="M90 56C78 36 58 44 68 56H90Z"
            fill={ribbonColor}
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="1.5"
          />
          <path
            d="M90 56C102 36 122 44 112 56H90Z"
            fill={ribbonColor}
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="1.5"
          />
          <circle cx="90" cy="55" r="7" fill={ribbonColor} />
        </>
      )}
    </g>
  </svg>
);

export const ChristmasTreeBannerArt: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <ellipse cx="60" cy="106" rx="44" ry="8" fill="rgba(255,255,255,0.65)" />
    <rect x="54" y="88" width="12" height="16" rx="2" fill="#78350F" />
    <path d="M60 16L24 58H96L60 16Z" fill="#16A34A" />
    <path d="M60 34L20 76H100L60 34Z" fill="#15803D" />
    <path d="M60 52L16 92H104L60 52Z" fill="#166534" />
    {/* Star */}
    <path d="M60 6L63.5 13L71 14L65.5 19L67 26.5L60 23L53 26.5L54.5 19L49 14L56.5 13L60 6Z" fill="#FACC15" />
    {/* Ornaments */}
    <circle cx="52" cy="48" r="4" fill="#EF4444" />
    <circle cx="70" cy="58" r="4" fill="#FACC15" />
    <circle cx="44" cy="74" r="4.5" fill="#3B82F6" />
    <circle cx="64" cy="78" r="4" fill="#EC4899" />
    <circle cx="78" cy="82" r="4" fill="#EF4444" />
    {/* Small gift under tree */}
    <rect x="26" y="88" width="16" height="14" rx="2" fill="#EF4444" />
    <rect x="32" y="88" width="4" height="14" fill="#22C55E" />
    {/* Snowman */}
    <circle cx="92" cy="94" r="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <circle cx="92" cy="82" r="6" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
    <circle cx="90" cy="81" r="1" fill="#0F172A" />
    <circle cx="94" cy="81" r="1" fill="#0F172A" />
  </svg>
);
