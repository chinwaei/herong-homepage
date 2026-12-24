export function CapeGirl() {
  return (
    <svg
      viewBox="0 0 400 460"
      className="w-64 sm:w-80 md:w-[380px] h-auto"
      role="img"
      aria-label="线描小女孩，披朱红披风，手持小宝剑，站在地平线上"
    >
      {/* stars & grass accents */}
      <g stroke="#6B6B6B" strokeWidth="1" opacity="0.6">
        <circle cx="70" cy="70" r="1.6" fill="#141414" className="animate-breathe" />
        <circle cx="330" cy="50" r="1.6" fill="#141414" className="animate-breathe" style={{ animationDelay: '1s' }} />
        <circle cx="360" cy="140" r="1.2" fill="#141414" className="animate-breathe" style={{ animationDelay: '2s' }} />
        <circle cx="40" cy="160" r="1.2" fill="#141414" className="animate-breathe" style={{ animationDelay: '0.5s' }} />
        <path d="M55 120 l6 -6 M61 120 l-6 -6" />
      </g>

      {/* ground line */}
      <line x1="30" y1="410" x2="370" y2="410" stroke="#141414" strokeWidth="1.2" />
      <g stroke="#7FA086" strokeWidth="1" fill="none" opacity="0.8">
        <path d="M70 410 c2 -8 4 -12 4 -16" />
        <path d="M80 410 c-2 -7 -1 -11 1 -14" />
        <path d="M330 410 c3 -9 5 -13 5 -18" />
        <path d="M340 410 c-2 -6 -2 -10 0 -13" />
      </g>

      {/* girl */}
      <g fill="none" stroke="#141414" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* head */}
        <circle cx="200" cy="180" r="26" />
        {/* hair: simple bun + strands */}
        <path d="M182 162 c6 -10 30 -10 36 0" />
        <path d="M176 178 c-2 -14 8 -26 24 -26 s26 12 24 26" />
        <circle cx="226" cy="152" r="7" />
        {/* face: eyes + slight smile */}
        <circle cx="191" cy="180" r="1.3" fill="#141414" />
        <circle cx="209" cy="180" r="1.3" fill="#141414" />
        <path d="M194 192 c4 3 8 3 12 0" strokeWidth="1.1" />

        {/* body / dress */}
        <path d="M192 206 L184 250 L216 250 L208 206" fill="#F7F6F3" />
        <path d="M184 250 L172 330 L228 330 L216 250" fill="#F7F6F3" />
        {/* arms */}
        <path d="M188 214 L160 246" />
        <path d="M212 214 L246 238" />

        {/* legs */}
        <path d="M190 330 L188 400" />
        <path d="M210 330 L212 400" />
        <path d="M182 404 h12 M206 404 h12" strokeWidth="2" />
      </g>

      {/* cape in vermilion, gently fluttering */}
      <g className="cape-flutter">
        <path
          d="M190 208 C160 230 150 290 158 348 L170 340 C168 290 176 240 196 214 Z"
          fill="#C84B31"
          stroke="#141414"
          strokeWidth="1.2"
        />
        <path
          d="M210 208 C240 230 250 290 242 348 L230 340 C232 290 224 240 204 214 Z"
          fill="#C84B31"
          stroke="#141414"
          strokeWidth="1.2"
        />
        <path d="M192 208 h16" stroke="#141414" strokeWidth="1.6" />
      </g>

      {/* sword in right hand (viewer's left) */}
      <g stroke="#141414" strokeWidth="1.4" strokeLinecap="round">
        <line x1="132" y1="262" x2="176" y2="230" />
        <line x1="150" y1="240" x2="158" y2="250" strokeWidth="2.2" />
        <path d="M136 258 l-8 4 6 4" fill="none" />
      </g>

      {/* tiny stars held near sword tip */}
      <g fill="#C84B31" opacity="0.9">
        <circle cx="122" cy="250" r="2" className="animate-breathe" />
        <circle cx="128" cy="238" r="1.4" className="animate-breathe" style={{ animationDelay: '1.2s' }} />
      </g>
    </svg>
  );
}
