/**
 * Ilustrações próprias dos produtos (SVG, sem marcas de terceiros).
 * Podem ser trocadas por fotos reais depois: basta substituir o
 * retorno de `productArt` por um <img>.
 */

const cylinder = `
<svg viewBox="0 0 240 220" role="img" aria-label="Ilustração de um botijão de gás P13" class="art">
  <defs>
    <linearGradient id="metal" x1="0" x2="1">
      <stop offset="0" stop-color="#7E888E"/><stop offset=".28" stop-color="#D8DEE1"/>
      <stop offset=".55" stop-color="#B4BCC1"/><stop offset="1" stop-color="#737D83"/>
    </linearGradient>
    <linearGradient id="collar" x1="0" x2="1">
      <stop offset="0" stop-color="#8A9399"/><stop offset=".4" stop-color="#C9D0D4"/><stop offset="1" stop-color="#7B858B"/>
    </linearGradient>
  </defs>
  <ellipse cx="120" cy="203" rx="64" ry="8" fill="#0A3D21" opacity=".14"/>
  <rect x="74" y="178" width="92" height="22" rx="5" fill="#80898F"/>
  <path d="M60 112c0-28 24-42 60-42s60 14 60 42v38c0 27-24 40-60 40s-60-13-60-40z" fill="url(#metal)"/>
  <path d="M82 38h76a8 8 0 0 1 8 8v30H74V46a8 8 0 0 1 8-8z" fill="url(#collar)"/>
  <rect x="86" y="46" width="22" height="16" rx="6" fill="#4F585D"/>
  <rect x="132" y="46" width="22" height="16" rx="6" fill="#4F585D"/>
  <rect x="113" y="52" width="14" height="22" rx="3" fill="#3B4347"/>
  <rect x="110" y="46" width="20" height="8" rx="2" fill="#2D3437"/>
  <rect x="60" y="120" width="120" height="32" fill="#0F5A2E"/>
  <rect x="60" y="120" width="120" height="4" fill="#8DC63F"/>
  <text x="120" y="144" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="17" fill="#fff" letter-spacing="1">13 kg</text>
  <rect x="82" y="84" width="12" height="30" rx="6" fill="#fff" opacity=".45"/>
  <rect x="82" y="158" width="12" height="18" rx="6" fill="#fff" opacity=".3"/>
</svg>`;

const water = `
<svg viewBox="0 0 240 220" role="img" aria-label="Ilustração de um galão de água mineral" class="art">
  <defs>
    <linearGradient id="bottle" x1="0" x2="1">
      <stop offset="0" stop-color="#5FAEE3"/><stop offset=".35" stop-color="#CBE9FA"/>
      <stop offset=".7" stop-color="#93CDF0"/><stop offset="1" stop-color="#4E9FD8"/>
    </linearGradient>
  </defs>
  <ellipse cx="120" cy="204" rx="58" ry="8" fill="#0A3D21" opacity=".14"/>
  <path d="M102 70V48c0-4 3-7 7-7h22c4 0 7 3 7 7v22z" fill="#A9DAF6"/>
  <rect x="104" y="22" width="32" height="22" rx="5" fill="#1D6FC2"/>
  <rect x="104" y="36" width="32" height="5" fill="#155AA0"/>
  <path d="M80 86c0-11 8-18 20-18h40c12 0 20 7 20 18l6 94c0 11-8 18-19 18H93c-11 0-19-7-19-18z" fill="url(#bottle)"/>
  <path d="M77 112q43 9 86 0M76 140q44 9 88 0M75 168q45 9 90 0" fill="none" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>
  <rect x="90" y="118" width="60" height="38" rx="8" fill="#fff" opacity=".92"/>
  <path d="M120 126s9 9.5 9 15a9 9 0 0 1-18 0c0-5.5 9-15 9-15z" fill="#1D6FC2"/>
  <rect x="90" y="80" width="9" height="28" rx="4.5" fill="#fff" opacity=".6"/>
</svg>`;

const stove = `
<svg viewBox="0 0 240 220" role="img" aria-label="Ilustração de uma panela no fogão com a chama do gás acesa" class="art">
  <ellipse cx="120" cy="206" rx="86" ry="7" fill="#0A3D21" opacity=".12"/>
  <path d="M96 40c-6 8 6 12 0 20M120 32c-6 8 6 12 0 20M144 40c-6 8 6 12 0 20" fill="none" stroke="#8DC63F" stroke-width="4" stroke-linecap="round"/>
  <rect x="44" y="92" width="20" height="10" rx="5" fill="#0A3D21"/>
  <rect x="176" y="92" width="20" height="10" rx="5" fill="#0A3D21"/>
  <path d="M60 80h120v44a14 14 0 0 1-14 14H74a14 14 0 0 1-14-14z" fill="#0F5A2E"/>
  <rect x="56" y="72" width="128" height="14" rx="7" fill="#18733C"/>
  <rect x="112" y="62" width="16" height="10" rx="4" fill="#0A3D21"/>
  <rect x="70" y="96" width="10" height="28" rx="5" fill="#fff" opacity=".22"/>
  <g>
    <path d="M84 160c-6-7-2-15 2-18 0 5 3 7 5 7 0-4 2-8 6-10-1 6 4 9 4 14a8 8 0 0 1-17 7z" fill="#2E8BFF"/>
    <path d="M112 160c-7-8-2-18 3-21 0 6 3 8 5 8 0-5 3-9 7-12-1 7 5 11 5 16a10 10 0 0 1-20 9z" fill="#2E8BFF"/>
    <path d="M142 160c-6-7-2-15 2-18 0 5 3 7 5 7 0-4 2-8 6-10-1 6 4 9 4 14a8 8 0 0 1-17 7z" fill="#2E8BFF"/>
    <path d="M90 160c-3-4-1-8 2-9 0 3 2 4 4 4a5 5 0 0 1-6 5z" fill="#A6D3FF"/>
    <path d="M119 160c-3-5-1-10 2-11 0 3 2 5 4 5a6 6 0 0 1-6 6z" fill="#A6D3FF"/>
    <path d="M148 160c-3-4-1-8 2-9 0 3 2 4 4 4a5 5 0 0 1-6 5z" fill="#A6D3FF"/>
  </g>
  <rect x="62" y="160" width="116" height="8" rx="3" fill="#3B4347"/>
  <rect x="26" y="168" width="188" height="26" rx="8" fill="#DCE3D9"/>
  <circle cx="52" cy="181" r="6" fill="#0F5A2E"/>
  <circle cx="72" cy="181" r="6" fill="#0F5A2E"/>
  <circle cx="188" cy="181" r="6" fill="#8DC63F"/>
</svg>`;

const arts: Record<string, string> = { cylinder, water, stove };

export const productArt = (name: string): string => arts[name] ?? '';
