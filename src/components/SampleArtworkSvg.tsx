import type { SampleSvgId } from '../types';

interface SampleArtworkSvgProps {
  svgId: SampleSvgId;
  className?: string;
}

export function SampleArtworkSvg({ svgId, className = 'w-full h-full' }: SampleArtworkSvgProps) {
  if (svgId === 'xray-house') {
    return (
      <svg
        viewBox="0 0 320 220"
        className={className}
        role="img"
        aria-label="Child drawing of an X-ray house showing family inside and big sun outside"
      >
        <rect width="320" height="220" fill="#FFFDF8" />
        {/* Soft sky crayon streak */}
        <path
          d="M12 24 C80 18, 190 22, 308 16"
          stroke="#BBD9EB"
          strokeWidth="18"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M20 46 C95 40, 210 44, 300 38"
          stroke="#BBD9EB"
          strokeWidth="14"
          strokeLinecap="round"
          opacity="0.3"
        />
        {/* Oversized happy sun */}
        <circle cx="268" cy="48" r="24" fill="#FFD166" stroke="#E09F3E" strokeWidth="3" />
        <g stroke="#E09F3E" strokeWidth="2.8" strokeLinecap="round">
          <line x1="268" y1="14" x2="268" y2="21" />
          <line x1="234" y1="48" x2="241" y2="48" />
          <line x1="295" y1="48" x2="303" y2="48" />
          <line x1="244" y1="24" x2="249" y2="29" />
          <line x1="291" y1="24" x2="286" y2="29" />
          <line x1="244" y1="72" x2="249" y2="67" />
          <line x1="291" y1="72" x2="286" y2="67" />
        </g>
        <circle cx="260" cy="44" r="2.2" fill="#2C2A29" />
        <circle cx="276" cy="44" r="2.2" fill="#2C2A29" />
        <path d="M259 54 Q268 62 277 54" fill="none" stroke="#2C2A29" strokeWidth="2.2" strokeLinecap="round" />

        {/* Baseline grass */}
        <path d="M0 188 Q80 183 160 187 T320 186 L320 220 L0 220 Z" fill="#BCE0C2" />
        <g stroke="#5E9C6F" strokeWidth="2.2" strokeLinecap="round">
          <path d="M18 189 L14 176 M18 189 L22 177" />
          <path d="M46 189 L42 178 M46 189 L51 177" />
          <path d="M272 188 L269 175 M272 188 L278 176" />
          <path d="M298 188 L294 176 M298 188 L303 177" />
        </g>

        {/* X-ray House outline */}
        <path
          d="M72 104 L162 48 L248 104 Z"
          fill="#E57A63"
          stroke="#4A3F3A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect
          x="84"
          y="104"
          width="152"
          height="84"
          fill="#FFF8EC"
          stroke="#4A3F3A"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Inside X-ray divider (living room & kitchen) */}
        <line x1="164" y1="104" x2="164" y2="188" stroke="#8C8078" strokeWidth="2" strokeDasharray="5 4" />
        {/* Table inside */}
        <rect x="178" y="156" width="44" height="6" fill="#B68A65" stroke="#4A3F3A" strokeWidth="1.6" />
        <line x1="184" y1="162" x2="184" y2="186" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="216" y1="162" x2="216" y2="186" stroke="#4A3F3A" strokeWidth="2" />
        {/* Cup on table */}
        <rect x="196" y="147" width="8" height="9" fill="#7EA8BE" stroke="#4A3F3A" strokeWidth="1.4" />

        {/* Family visible inside X-ray wall */}
        {/* Adult */}
        <circle cx="116" cy="132" r="10" fill="#FFE2C6" stroke="#4A3F3A" strokeWidth="2" />
        <circle cx="113" cy="130" r="1.2" fill="#2C2A29" />
        <circle cx="119" cy="130" r="1.2" fill="#2C2A29" />
        <path d="M113 136 Q116 139 119 136" fill="none" stroke="#2C2A29" strokeWidth="1.4" />
        <path d="M116 142 L106 168 L126 168 Z" fill="#81B29A" stroke="#4A3F3A" strokeWidth="2" strokeLinejoin="round" />
        <line x1="110" y1="168" x2="110" y2="184" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="122" y1="168" x2="122" y2="184" stroke="#4A3F3A" strokeWidth="2" />

        {/* Child */}
        <circle cx="145" cy="144" r="8.5" fill="#FFE2C6" stroke="#4A3F3A" strokeWidth="2" />
        <circle cx="142" cy="143" r="1.1" fill="#2C2A29" />
        <circle cx="148" cy="143" r="1.1" fill="#2C2A29" />
        <path d="M142 148 Q145 151 148 148" fill="none" stroke="#2C2A29" strokeWidth="1.3" />
        <path d="M145 153 L137 172 L153 172 Z" fill="#F2CC8F" stroke="#4A3F3A" strokeWidth="2" strokeLinejoin="round" />
        <line x1="141" y1="172" x2="141" y2="184" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="149" y1="172" x2="149" y2="184" stroke="#4A3F3A" strokeWidth="2" />

        {/* Exterior tiny window & light eraser trace */}
        <rect x="210" y="114" width="18" height="18" fill="#D4ECF7" stroke="#4A3F3A" strokeWidth="1.8" />
        <line x1="219" y1="114" x2="219" y2="132" stroke="#4A3F3A" strokeWidth="1.4" />
        <line x1="210" y1="123" x2="228" y2="123" stroke="#4A3F3A" strokeWidth="1.4" />
        {/* Faint erased roof retry line */}
        <path
          d="M78 106 L160 58 L242 106"
          fill="none"
          stroke="#4A3F3A"
          strokeWidth="1.5"
          opacity="0.2"
          strokeDasharray="6 4"
        />
      </svg>
    );
  }

  if (svgId === 'xray-house-v2') {
    return (
      <svg
        viewBox="0 0 320 220"
        className={className}
        role="img"
        aria-label="Expanded second session drawing of the X-ray house with chimney, rainbow, flowers, and dog"
      >
        <rect width="320" height="220" fill="#FFFDF8" />
        {/* Rainbow arc */}
        <path d="M22 106 A110 85 0 0 1 196 42" fill="none" stroke="#E07A5F" strokeWidth="5" opacity="0.65" />
        <path d="M29 108 A103 78 0 0 1 198 49" fill="none" stroke="#F2CC8F" strokeWidth="5" opacity="0.75" />
        <path d="M36 110 A96 71 0 0 1 200 56" fill="none" stroke="#81B29A" strokeWidth="5" opacity="0.7" />
        <path d="M43 112 A89 64 0 0 1 202 63" fill="none" stroke="#7EA8BE" strokeWidth="5" opacity="0.7" />

        {/* Sun */}
        <circle cx="272" cy="46" r="22" fill="#FFD166" stroke="#E09F3E" strokeWidth="3" />
        <circle cx="265" cy="43" r="2" fill="#2C2A29" />
        <circle cx="279" cy="43" r="2" fill="#2C2A29" />
        <path d="M264 51 Q272 58 280 51" fill="none" stroke="#2C2A29" strokeWidth="2" strokeLinecap="round" />

        {/* Baseline grass */}
        <path d="M0 186 Q80 180 160 186 T320 184 L320 220 L0 220 Z" fill="#A9D6B1" />
        {/* Flowers */}
        <g>
          <line x1="34" y1="186" x2="34" y2="164" stroke="#4D8A5A" strokeWidth="2.5" />
          <circle cx="34" cy="160" r="6" fill="#E07A5F" stroke="#4A3F3A" strokeWidth="1.5" />
          <circle cx="34" cy="160" r="2.2" fill="#FFD166" />
        </g>
        <g>
          <line x1="56" y1="186" x2="56" y2="168" stroke="#4D8A5A" strokeWidth="2.5" />
          <circle cx="56" cy="164" r="5.5" fill="#F2CC8F" stroke="#4A3F3A" strokeWidth="1.5" />
          <circle cx="56" cy="164" r="2" fill="#E07A5F" />
        </g>

        {/* Chimney with curly smoke */}
        <rect x="206" y="54" width="18" height="32" fill="#C97E6B" stroke="#4A3F3A" strokeWidth="2.5" />
        <path d="M215 48 C207 38, 226 30, 214 18" fill="none" stroke="#8C8078" strokeWidth="2.5" strokeLinecap="round" />

        {/* House */}
        <path d="M80 100 L166 44 L250 100 Z" fill="#E07A5F" stroke="#4A3F3A" strokeWidth="3" strokeLinejoin="round" />
        <rect x="92" y="100" width="146" height="86" fill="#FFF8EC" stroke="#4A3F3A" strokeWidth="3" />
        <line x1="168" y1="100" x2="168" y2="186" stroke="#8C8078" strokeWidth="2" strokeDasharray="5 4" />

        {/* Family + pets */}
        <circle cx="118" cy="128" r="9.5" fill="#FFE2C6" stroke="#4A3F3A" strokeWidth="2" />
        <path d="M118 138 L108 164 L128 164 Z" fill="#81B29A" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="113" y1="164" x2="113" y2="182" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="123" y1="164" x2="123" y2="182" stroke="#4A3F3A" strokeWidth="2" />

        <circle cx="148" cy="138" r="8.5" fill="#FFE2C6" stroke="#4A3F3A" strokeWidth="2" />
        <path d="M148 147 L140 168 L156 168 Z" fill="#F2CC8F" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="144" y1="168" x2="144" y2="182" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="152" y1="168" x2="152" y2="182" stroke="#4A3F3A" strokeWidth="2" />

        {/* Dining table with food */}
        <rect x="180" y="152" width="46" height="6" fill="#B68A65" stroke="#4A3F3A" strokeWidth="1.6" />
        <line x1="186" y1="158" x2="186" y2="184" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="220" y1="158" x2="220" y2="184" stroke="#4A3F3A" strokeWidth="2" />
        <circle cx="196" cy="146" r="5" fill="#E07A5F" stroke="#4A3F3A" strokeWidth="1.4" />
        <rect x="208" y="143" width="8" height="9" fill="#7EA8BE" stroke="#4A3F3A" strokeWidth="1.4" />

        {/* Puppy outside */}
        <ellipse cx="276" cy="176" rx="14" ry="9" fill="#C99A6B" stroke="#4A3F3A" strokeWidth="2" />
        <circle cx="290" cy="167" r="7.5" fill="#C99A6B" stroke="#4A3F3A" strokeWidth="2" />
        <circle cx="292" cy="166" r="1.3" fill="#2C2A29" />
        <path d="M262 174 Q256 164 261 162" fill="none" stroke="#4A3F3A" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="268" y1="184" x2="268" y2="192" stroke="#4A3F3A" strokeWidth="2" />
        <line x1="284" y1="184" x2="284" y2="192" stroke="#4A3F3A" strokeWidth="2" />
        {/* Hearts */}
        <path d="M132 115 c-3-5 -10-3 -10 2 c0 5 10 10 10 10 c0 0 10-5 10-10 c0-5 -7-7 -10-2z" fill="#E07A5F" />
      </svg>
    );
  }

  if (svgId === 'big-head-family') {
    return (
      <svg
        viewBox="0 0 320 220"
        className={className}
        role="img"
        aria-label="Preschematic child drawing of floating big-head family figures in bright colors"
      >
        <rect width="320" height="220" fill="#FFFDF8" />
        {/* Playful floating pastel swirls / confetti dots */}
        <circle cx="42" cy="36" r="8" fill="#F2CC8F" opacity="0.55" />
        <circle cx="282" cy="48" r="10" fill="#81B29A" opacity="0.45" />
        <circle cx="268" cy="176" r="7" fill="#E07A5F" opacity="0.5" />
        <circle cx="38" cy="168" r="9" fill="#7EA8BE" opacity="0.45" />
        <path d="M148 26 L151 34 L160 34 L153 39 L155 47 L148 42 L141 47 L143 39 L136 34 L145 34 Z" fill="#FFD166" stroke="#D99B26" strokeWidth="1.5" />

        {/* Figure 1 - Big-head Mom/Caregiver (left, floating) */}
        <g transform="translate(82, 92) rotate(-6)">
          <circle cx="0" cy="-14" r="30" fill="#FFE6CC" stroke="#5A453B" strokeWidth="3" />
          {/* Curly hair */}
          <path d="M-28 -20 C-30 -48, 28 -48, 28 -20" fill="#D97059" stroke="#5A453B" strokeWidth="2.5" />
          <circle cx="-10" cy="-16" r="3.5" fill="#2C2A29" />
          <circle cx="10" cy="-16" r="3.5" fill="#2C2A29" />
          <circle cx="-16" cy="-6" r="4.5" fill="#F4A28F" opacity="0.7" />
          <circle cx="16" cy="-6" r="4.5" fill="#F4A28F" opacity="0.7" />
          <path d="M-11 -4 Q0 8 11 -4" fill="none" stroke="#2C2A29" strokeWidth="2.8" strokeLinecap="round" />
          {/* Arms directly off head/tiny body */}
          <line x1="-26" y1="0" x2="-46" y2="-16" stroke="#5A453B" strokeWidth="3" strokeLinecap="round" />
          <line x1="26" y1="0" x2="46" y2="10" stroke="#5A453B" strokeWidth="3" strokeLinecap="round" />
          <rect x="-12" y="16" width="24" height="24" rx="8" fill="#81B29A" stroke="#5A453B" strokeWidth="2.8" />
          <line x1="-7" y1="40" x2="-10" y2="66" stroke="#5A453B" strokeWidth="3" strokeLinecap="round" />
          <line x1="7" y1="40" x2="10" y2="66" stroke="#5A453B" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Figure 2 - Child (center, floating slightly higher) */}
        <g transform="translate(166, 114) rotate(3)">
          <circle cx="0" cy="-12" r="28" fill="#FFF0DB" stroke="#5A453B" strokeWidth="3" />
          <path d="M-24 -26 L-14 -40 L-4 -30 L4 -42 L14 -30 L24 -38 L22 -22" fill="none" stroke="#3D5A80" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="-9" cy="-12" r="3.4" fill="#2C2A29" />
          <circle cx="9" cy="-12" r="3.4" fill="#2C2A29" />
          <path d="M-12 0 Q0 13 12 0" fill="none" stroke="#2C2A29" strokeWidth="2.8" strokeLinecap="round" />
          {/* Tadpole/simple arms & legs */}
          <line x1="-26" y1="4" x2="-40" y2="-10" stroke="#5A453B" strokeWidth="3" strokeLinecap="round" />
          <line x1="26" y1="4" x2="42" y2="-10" stroke="#5A453B" strokeWidth="3" strokeLinecap="round" />
          <line x1="-10" y1="14" x2="-14" y2="48" stroke="#E07A5F" strokeWidth="4" strokeLinecap="round" />
          <line x1="10" y1="14" x2="14" y2="48" stroke="#E07A5F" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Figure 3 - Big-head Dad/Sibling (right, tilted happily) */}
        <g transform="translate(242, 102) rotate(8)">
          <circle cx="0" cy="-14" r="27" fill="#FFE6CC" stroke="#5A453B" strokeWidth="3" />
          <path d="M-24 -22 Q0 -48 24 -22" fill="#4A6B82" stroke="#5A453B" strokeWidth="2.5" />
          <circle cx="-9" cy="-15" r="3.2" fill="#2C2A29" />
          <circle cx="9" cy="-15" r="3.2" fill="#2C2A29" />
          <circle cx="-15" cy="-5" r="4" fill="#F2CC8F" opacity="0.8" />
          <circle cx="15" cy="-5" r="4" fill="#F2CC8F" opacity="0.8" />
          <path d="M-9 -4 Q0 6 9 -4" fill="none" stroke="#2C2A29" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="-14" y="13" width="28" height="22" rx="7" fill="#F2CC8F" stroke="#5A453B" strokeWidth="2.6" />
          <line x1="-8" y1="35" x2="-11" y2="62" stroke="#5A453B" strokeWidth="3" strokeLinecap="round" />
          <line x1="8" y1="35" x2="11" y2="62" stroke="#5A453B" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* Floating vibrant heart between them */}
        <path
          d="M126 52 c-4-7 -15-4 -15 3 c0 8 15 15 15 15 c0 0 15-7 15-15 c0-7 -11-10 -15-3z"
          fill="#E07A5F"
          stroke="#5A453B"
          strokeWidth="2"
        />
      </svg>
    );
  }

  // erased-sneaker (Upper Elementary, Dawning Realism with visible smudges & retries)
  return (
    <svg
      viewBox="0 0 320 220"
      className={className}
      role="img"
      aria-label="Upper elementary pencil sketch of a sneaker with visible eraser marks and retry lines"
    >
      <defs>
        <filter id="smudgeBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>
      <rect width="320" height="220" fill="#FAF8F3" />
      {/* Subtle sketchbook paper texture lines */}
      <g stroke="#E7E1D4" strokeWidth="1">
        <line x1="0" y1="40" x2="320" y2="40" />
        <line x1="0" y1="80" x2="320" y2="80" />
        <line x1="0" y1="120" x2="320" y2="120" />
        <line x1="0" y1="160" x2="320" y2="160" />
        <line x1="0" y1="200" x2="320" y2="200" />
      </g>

      {/* Heavy graphite eraser smudge clouds */}
      <g filter="url(#smudgeBlur)" opacity="0.48">
        <ellipse cx="145" cy="118" rx="76" ry="34" fill="#9E9B95" />
        <ellipse cx="222" cy="140" rx="44" ry="20" fill="#8C8982" />
        <ellipse cx="86" cy="96" rx="28" ry="26" fill="#A8A49D" />
      </g>

      {/* Ghost erased previous sneaker attempts */}
      <path
        d="M54 156 L66 78 L112 80 L146 116 L248 124 C266 126, 272 142, 266 158 Z"
        fill="none"
        stroke="#6B6862"
        strokeWidth="2"
        opacity="0.28"
        strokeDasharray="6 3"
      />
      <path
        d="M64 162 L72 90 L122 88 L158 126 L236 130"
        fill="none"
        stroke="#6B6862"
        strokeWidth="1.5"
        opacity="0.25"
      />

      {/* Main bold graphite retry lines of sneaker */}
      <path
        d="M60 156 L72 72 C75 68, 86 68, 94 74 C104 82, 118 82, 128 74 L148 104 C166 122, 198 128, 240 130 C258 132, 266 144, 262 158 L256 164 L62 164 Z"
        fill="#FFFFFF"
        fillOpacity="0.55"
        stroke="#3A3835"
        strokeWidth="2.8"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Sole detail */}
      <path
        d="M60 152 C110 155, 200 156, 262 152"
        fill="none"
        stroke="#3A3835"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M62 164 L256 164"
        fill="none"
        stroke="#2C2A29"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Laces (carefully redrawn) */}
      <g stroke="#3A3835" strokeWidth="2.1" strokeLinecap="round">
        <line x1="126" y1="88" x2="142" y2="96" />
        <line x1="138" y1="98" x2="154" y2="105" />
        <line x1="150" y1="108" x2="167" y2="114" />
        <line x1="164" y1="118" x2="180" y2="122" />
      </g>

      {/* Careful cross-hatching shadow on heel */}
      <g stroke="#524F4A" strokeWidth="1.2" opacity="0.65">
        <line x1="68" y1="116" x2="82" y2="132" />
        <line x1="66" y1="126" x2="82" y2="144" />
        <line x1="65" y1="136" x2="78" y2="150" />
        <line x1="78" y1="114" x2="94" y2="130" />
      </g>

      {/* Unfinished side logo line + eraser crumbs */}
      <path d="M126 144 Q158 148 188 134" fill="none" stroke="#3A3835" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M126 144 Q150 154 172 148" fill="none" stroke="#6B6862" strokeWidth="1.4" strokeDasharray="3 3" />

      {/* Tiny eraser shavings */}
      <g fill="#E6DFD5" stroke="#8C8780" strokeWidth="0.8">
        <rect x="206" y="176" width="8" height="3" rx="1.5" transform="rotate(14 206 176)" />
        <rect x="192" y="182" width="6" height="2.5" rx="1.2" transform="rotate(-18 192 182)" />
        <rect x="228" y="180" width="9" height="3" rx="1.5" transform="rotate(6 228 180)" />
        <rect x="112" y="180" width="7" height="2.8" rx="1.4" transform="rotate(-10 112 180)" />
      </g>

      {/* Hesitant scribbled arrow/note in corner */}
      <path d="M242 82 Q232 94 218 106" fill="none" stroke="#706C65" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M250 74 Q256 66 260 72 Q262 77 254 81" fill="none" stroke="#706C65" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="254" cy="87" r="1.3" fill="#706C65" />
    </svg>
  );
}
