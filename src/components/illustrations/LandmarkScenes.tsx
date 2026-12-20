import type { ReactElement } from 'react';

interface LandmarkSceneProps {
  destinationId: string;
  className?: string;
}

/**
 * Hand-crafted isometric architectural landmark dioramas on bevelled plinths
 * matching Reference Image #3's palette (warm sandstone, slate blue, antique gold,
 * deep harbor teal, crimson accents) with crisp vector shading.
 */
export default function LandmarkScene({ destinationId, className = 'w-full h-44' }: LandmarkSceneProps) {
  const renderScene = (): ReactElement => {
    switch (destinationId) {
      case 'uk':
        return (
          <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <defs>
              <linearGradient id="uk-stone" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ecd39d" />
                <stop offset="100%" stopColor="#b99658" />
              </linearGradient>
              <linearGradient id="uk-roof" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#486684" />
                <stop offset="100%" stopColor="#253b54" />
              </linearGradient>
              <linearGradient id="uk-base" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8fa0b5" />
                <stop offset="100%" stopColor="#58697f" />
              </linearGradient>
            </defs>
            {/* Isometric plinth */}
            <polygon points="130,174 36,128 130,88 224,128" fill="#a8b4c4" />
            <polygon points="36,128 130,174 130,183 36,137" fill="#5e6f84" />
            <polygon points="224,128 130,174 130,183 224,137" fill="#46566b" />
            {/* Thames corner */}
            <polygon points="170,155 215,133 190,118 148,139" fill="#3a7496" opacity="0.85" />
            {/* Parliament wing */}
            <polygon points="56,122 108,98 108,128 56,144" fill="#d9be83" />
            <polygon points="56,122 108,98 92,89 46,112" fill="url(#uk-roof)" />
            <g fill="#614d28" opacity="0.7">
              <rect x="64" y="122" width="5" height="9" rx="1" />
              <rect x="75" y="117" width="5" height="9" rx="1" />
              <rect x="86" y="112" width="5" height="9" rx="1" />
              <rect x="97" y="107" width="5" height="9" rx="1" />
            </g>
            {/* Big Ben Clock Tower */}
            <polygon points="112,56 130,48 130,136 112,144" fill="url(#uk-stone)" />
            <polygon points="130,48 148,56 148,144 130,136" fill="#a98548" />
            {/* Tower spire */}
            <polygon points="130,10 112,50 130,44" fill="url(#uk-roof)" />
            <polygon points="130,10 148,50 130,44" fill="#1e3147" />
            <line x1="130" y1="2" x2="130" y2="12" stroke="#f6e3a1" strokeWidth="2.5" />
            {/* Clock faces */}
            <circle cx="121" cy="70" r="6.5" fill="#fcf2d4" stroke="#85682f" strokeWidth="1.5" />
            <line x1="121" y1="70" x2="121" y2="66" stroke="#223247" strokeWidth="1.5" />
            <line x1="121" y1="70" x2="124.5" y2="70" stroke="#223247" strokeWidth="1.5" />
            <circle cx="139" cy="70" r="6.5" fill="#e9d8a6" stroke="#6f5523" strokeWidth="1.5" />
            <line x1="139" y1="70" x2="139" y2="66" stroke="#223247" strokeWidth="1.5" />
            {/* Decorative gold trim */}
            <polygon points="110,56 130,47 150,56 130,64" fill="#f0d388" opacity="0.55" />
            <g fill="#5f4a22" opacity="0.5">
              <rect x="116" y="88" width="3" height="32" rx="1" />
              <rect x="122" y="86" width="3" height="32" rx="1" />
              <rect x="135" y="86" width="3" height="32" rx="1" />
              <rect x="141" y="88" width="3" height="32" rx="1" />
            </g>
            {/* Iconic red double-decker bus */}
            <g transform="translate(152, 128)">
              <polygon points="0,8 26,-4 38,3 12,15" fill="#ef4b46" />
              <polygon points="0,8 12,15 12,26 0,19" fill="#b92522" />
              <polygon points="12,15 38,3 38,14 12,26" fill="#d9322f" />
              <polygon points="15,15 24,11 24,16 15,20" fill="#a8d5f5" />
              <polygon points="27,9 35,5 35,10 27,14" fill="#a8d5f5" />
              <circle cx="17" cy="24" r="3" fill="#1e293b" />
              <circle cx="33" cy="16" r="3" fill="#1e293b" />
            </g>
            {/* Trees */}
            <ellipse cx="72" cy="144" rx="10" ry="6" fill="#467a54" />
            <circle cx="72" cy="138" r="7" fill="#5da169" />
            <circle cx="195" cy="116" r="6" fill="#4e8a5c" />
          </svg>
        );

      case 'france':
        return (
          <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <defs>
              <linearGradient id="fr-iron" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#d9b775" />
                <stop offset="100%" stopColor="#85693d" />
              </linearGradient>
              <linearGradient id="fr-river" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#2e6f95" />
                <stop offset="100%" stopColor="#589cc0" />
              </linearGradient>
            </defs>
            {/* Plinth */}
            <polygon points="130,174 34,126 130,84 226,126" fill="#cbd3de" />
            <polygon points="34,126 130,174 130,183 34,135" fill="#637388" />
            <polygon points="226,126 130,174 130,183 226,135" fill="#48576d" />
            {/* Seine canal */}
            <polygon points="104,161 196,114 218,125 128,172" fill="url(#fr-river)" />
            {/* Autumn park patch */}
            <polygon points="56,126 112,100 132,110 78,136" fill="#6d9260" />
            {/* Haussmann block left */}
            <polygon points="52,106 82,92 82,116 52,130" fill="#efe3c9" />
            <polygon points="82,92 100,100 100,124 82,116" fill="#d1c19d" />
            <polygon points="50,106 82,90 102,99 70,115" fill="#4b6482" />
            {/* Eiffel Tower silhouette */}
            <path d="M128,16 L132,16 L137,62 L145,94 L160,128 L149,132 L139,108 Q130,96 121,108 L111,132 L100,128 L115,94 L123,62 Z" fill="url(#fr-iron)" />
            <path d="M126,22 L134,22 L135,58 L125,58 Z" fill="#f1d893" opacity="0.3" />
            <rect x="115" y="92" width="30" height="5" rx="1" fill="#f2d68d" />
            <rect x="121" y="60" width="18" height="4" rx="1" fill="#f2d68d" />
            <line x1="130" y1="6" x2="130" y2="17" stroke="#f7e6ad" strokeWidth="2.2" />
            {/* Cross braces */}
            <line x1="118" y1="88" x2="142" y2="88" stroke="#6f562b" strokeWidth="1.5" />
            <line x1="110" y1="112" x2="122" y2="96" stroke="#6f562b" strokeWidth="1.4" />
            <line x1="150" y1="112" x2="138" y2="96" stroke="#6f562b" strokeWidth="1.4" />
            {/* Seine bridge */}
            <polygon points="150,136 176,123 190,131 164,144" fill="#d9cbb0" />
            {/* Autumn trees */}
            <circle cx="88" cy="128" r="7" fill="#d9893e" />
            <circle cx="101" cy="122" r="5.5" fill="#e8ad52" />
            <circle cx="172" cy="108" r="6" fill="#5e965d" />
            <circle cx="184" cy="113" r="5" fill="#c97438" />
          </svg>
        );

      case 'usa':
        return (
          <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <defs>
              <linearGradient id="us-copper" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8bd4be" />
                <stop offset="100%" stopColor="#468b7a" />
              </linearGradient>
              <linearGradient id="us-water" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2c7fa1" />
                <stop offset="100%" stopColor="#1b5474" />
              </linearGradient>
            </defs>
            {/* Harbor water plinth */}
            <polygon points="130,174 34,126 130,84 226,126" fill="url(#us-water)" />
            <polygon points="34,126 130,174 130,183 34,135" fill="#18435e" />
            <polygon points="226,126 130,174 130,183 226,135" fill="#123147" />
            {/* Star-shaped Liberty Island base */}
            <polygon points="130,152 72,126 130,100 188,126" fill="#d5cab5" />
            <polygon points="72,126 130,152 130,160 72,134" fill="#9a8f7a" />
            <polygon points="188,126 130,152 130,160 188,134" fill="#7c7361" />
            {/* Pedestal */}
            <polygon points="108,118 130,108 130,136 108,126" fill="#dfd5c3" />
            <polygon points="130,108 152,118 152,126 130,136" fill="#b4a790" />
            <polygon points="116,88 130,81 130,124 116,118" fill="#cfc3ad" />
            <polygon points="130,81 144,88 144,118 130,124" fill="#a89b84" />
            {/* Statue of Liberty */}
            <path d="M122,86 L124,54 L130,49 L136,54 L138,86 Z" fill="url(#us-copper)" />
            {/* Draped toga highlight */}
            <line x1="127" y1="54" x2="125" y2="85" stroke="#baf0df" strokeWidth="1.5" opacity="0.6" />
            {/* Raised torch arm */}
            <line x1="125" y1="56" x2="117" y2="32" stroke="#6ec0a7" strokeWidth="4.2" strokeLinecap="round" />
            <rect x="114" y="25" width="6" height="7" fill="#c9a554" rx="1" />
            <path d="M117,15 Q122,22 117,27 Q112,22 117,15 Z" fill="#f7da79" />
            {/* Tablet arm */}
            <rect x="135" y="59" width="6" height="9" fill="#5da693" transform="rotate(-12 138 63)" />
            {/* Head & crown rays */}
            <circle cx="130" cy="46" r="5" fill="#7ecbb4" />
            <g stroke="#a5e8d4" strokeWidth="1.2">
              <line x1="130" y1="41" x2="130" y2="36" />
              <line x1="126" y1="42" x2="123" y2="38" />
              <line x1="134" y1="42" x2="137" y2="38" />
            </g>
            {/* Tiny yellow NYC cab */}
            <g transform="translate(154, 130)">
              <polygon points="0,4 13,-2 20,2 7,8" fill="#f6c743" />
              <polygon points="0,4 7,8 7,12 0,8" fill="#c99a1e" />
              <polygon points="7,8 20,2 20,6 7,12" fill="#e6b432" />
            </g>
            {/* Park trees */}
            <circle cx="88" cy="122" r="6" fill="#4f9462" />
            <circle cx="172" cy="118" r="6.5" fill="#468356" />
            <circle cx="182" cy="123" r="5" fill="#63aa74" />
          </svg>
        );

      case 'canada':
        return (
          <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <polygon points="130,174 34,126 130,84 226,126" fill="#9fb0c4" />
            <polygon points="34,126 130,174 130,183 34,135" fill="#5c6f86" />
            <polygon points="226,126 130,174 130,183 226,135" fill="#45556b" />
            {/* Lakefront */}
            <polygon points="132,168 214,127 196,118 114,158" fill="#2e6f96" />
            {/* Skyline towers */}
            <polygon points="76,122 92,114 92,72 76,80" fill="#5f86b2" />
            <polygon points="92,114 106,120 106,78 92,72" fill="#3b5f86" />
            <polygon points="154,116 170,108 170,82 154,90" fill="#6d93bd" />
            <polygon points="170,108 184,115 184,89 170,82" fill="#456b92" />
            {/* CN Tower */}
            <polygon points="124,134 136,134 133,32 127,32" fill="#dce5f0" />
            <polygon points="130,134 136,134 133,32 130,32" fill="#a8b8cb" />
            <ellipse cx="130" cy="54" rx="14" ry="6" fill="#e8c872" />
            <ellipse cx="130" cy="52" rx="14" ry="5" fill="#f7f9fc" />
            <line x1="130" y1="6" x2="130" y2="48" stroke="#f4f7fc" strokeWidth="2.4" />
            {/* Autumn maple trees */}
            <circle cx="68" cy="128" r="7" fill="#c94b3b" />
            <circle cx="192" cy="122" r="6" fill="#d97236" />
          </svg>
        );

      case 'australia':
        return (
          <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <polygon points="130,174 34,126 130,84 226,126" fill="#2c7aa1" />
            <polygon points="34,126 130,174 130,183 34,135" fill="#1b4d6b" />
            <polygon points="226,126 130,174 130,183 226,135" fill="#123a52" />
            {/* Harbor podium */}
            <polygon points="124,154 62,124 126,96 188,126" fill="#d6c5a3" />
            <polygon points="62,124 124,154 124,162 62,132" fill="#a39273" />
            {/* Iconic Opera House Shells */}
            <path d="M84,124 Q96,74 122,110 Z" fill="#f7f4ec" />
            <path d="M108,122 Q122,56 150,104 Z" fill="#ffffff" />
            <path d="M132,122 Q144,72 168,108 Z" fill="#f0eadb" />
            <path d="M152,124 Q162,88 180,114 Z" fill="#e6decb" />
            {/* Gold accent trim */}
            <path d="M108,122 Q122,56 150,104" fill="none" stroke="#d8b566" strokeWidth="1.8" />
            {/* Sailboat */}
            <polygon points="196,136 204,132 199,116" fill="#fff7e2" />
            <polygon points="194,138 206,132 204,136 196,140" fill="#c95042" />
          </svg>
        );

      case 'germany':
        return (
          <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <polygon points="130,174 34,126 130,84 226,126" fill="#b4becb" />
            <polygon points="34,126 130,174 130,183 34,135" fill="#5f6f84" />
            <polygon points="226,126 130,174 130,183 226,135" fill="#46556b" />
            {/* Sandstone Brandenburg Gate */}
            <polygon points="66,124 176,74 192,82 82,132" fill="#e2c996" />
            {/* Columns */}
            <g fill="#f0dbae" stroke="#8e7445" strokeWidth="0.6">
              <rect x="78" y="96" width="8" height="34" />
              <rect x="98" y="87" width="8" height="34" />
              <rect x="118" y="78" width="8" height="34" />
              <rect x="138" y="69" width="8" height="34" />
              <rect x="158" y="60" width="8" height="34" />
            </g>
            {/* Attic roof */}
            <polygon points="66,94 176,44 192,52 82,102" fill="#c9af7b" />
            <polygon points="66,94 176,44 176,58 66,108" fill="#ebd6a6" />
            {/* Golden Quadriga */}
            <path d="M122,52 L138,44 L142,56 L126,64 Z" fill="#e8c872" />
            <circle cx="132" cy="40" r="4" fill="#f7e4a8" />
            {/* Avenue trees */}
            <circle cx="72" cy="140" r="6" fill="#4f8959" />
            <circle cx="176" cy="126" r="7" fill="#5e9b66" />
          </svg>
        );

      case 'japan':
        return (
          <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <polygon points="130,174 34,126 130,84 226,126" fill="#9fb0c0" />
            <polygon points="34,126 130,174 130,183 34,135" fill="#57687d" />
            <polygon points="226,126 130,174 130,183 226,135" fill="#415063" />
            {/* Pagoda Tiers */}
            <g>
              <rect x="116" y="114" width="28" height="20" fill="#f2ebdd" />
              <polygon points="100,116 130,104 160,116 130,126" fill="#2e3f57" />
              <rect x="119" y="92" width="22" height="16" fill="#c9463c" />
              <polygon points="104,94 130,83 156,94 130,104" fill="#2e3f57" />
              <rect x="122" y="72" width="16" height="14" fill="#f2ebdd" />
              <polygon points="109,74 130,64 151,74 130,82" fill="#2e3f57" />
              <rect x="124" y="54" width="12" height="12" fill="#c9463c" />
              <polygon points="113,56 130,46 147,56 130,64" fill="#2e3f57" />
              <line x1="130" y1="26" x2="130" y2="48" stroke="#e8c872" strokeWidth="2.5" />
            </g>
            {/* Torii Gate */}
            <g stroke="#d43f35" strokeWidth="4">
              <line x1="164" y1="126" x2="164" y2="144" />
              <line x1="184" y1="117" x2="184" y2="135" />
              <line x1="158" y1="127" x2="190" y2="113" />
            </g>
            {/* Cherry blossoms */}
            <circle cx="80" cy="126" r="8" fill="#f2a9bc" />
            <circle cx="92" cy="119" r="6" fill="#f7c4d1" />
            <circle cx="192" cy="120" r="6" fill="#f2a9bc" />
          </svg>
        );

      case 'switzerland':
      default:
        return (
          <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
            <polygon points="130,174 34,126 130,84 226,126" fill="#4f88a8" />
            <polygon points="34,126 130,174 130,183 34,135" fill="#2a5570" />
            <polygon points="226,126 130,174 130,183 226,135" fill="#1e3f54" />
            {/* Alpine rock ledge */}
            <polygon points="130,152 46,118 130,72 214,118" fill="#708299" />
            {/* Snow-capped Matterhorn peak */}
            <polygon points="130,22 76,120 130,136" fill="#c7d5e6" />
            <polygon points="130,22 184,120 130,136" fill="#8095b0" />
            <polygon points="130,22 104,70 130,78" fill="#ffffff" />
            <polygon points="130,22 154,70 130,78" fill="#dbe6f2" />
            {/* Swiss chalet spires */}
            <polygon points="90,126 106,118 106,134 90,142" fill="#f0e6d2" />
            <polygon points="88,126 108,116 98,108" fill="#c2493f" />
            {/* Gold cross accent on tower */}
            <polygon points="164,122 174,117 174,132 164,137" fill="#ebd9a7" />
            <polygon points="169,98 164,118 174,118" fill="#2e4a69" />
            {/* Pine trees */}
            <polygon points="68,128 74,112 80,128" fill="#3a6b52" />
            <polygon points="186,124 192,108 198,124" fill="#305a44" />
          </svg>
        );
    }
  };

  return (
    <div className="relative flex items-center justify-center overflow-visible">
      {/* Subtle golden glow beneath isometric plinth */}
      <div
        className="pointer-events-none absolute inset-x-10 bottom-3 h-10 rounded-full opacity-45 blur-xl"
        style={{ background: 'radial-gradient(circle, rgba(232,200,114,0.45), transparent 72%)' }}
      />
      {renderScene()}
    </div>
  );
}
