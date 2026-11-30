var e=[{x:200,y:122,r:0,s:.96},{x:156,y:132,r:-16,s:.92},{x:244,y:132,r:16,s:.92},{x:118,y:158,r:-28,s:.88},{x:282,y:158,r:28,s:.88},{x:174,y:158,r:-8,s:1},{x:226,y:158,r:8,s:1},{x:134,y:186,r:-22,s:.95},{x:266,y:186,r:22,s:.95},{x:200,y:182,r:0,s:1.04},{x:160,y:206,r:-12,s:.98},{x:240,y:206,r:12,s:.98},{x:200,y:222,r:0,s:1.02},{x:112,y:210,r:-32,s:.86},{x:288,y:210,r:32,s:.86},{x:138,y:116,r:-20,s:.84},{x:262,y:116,r:20,s:.84},{x:174,y:242,r:-10,s:.9},{x:226,y:242,r:10,s:.9}];function t(t,n){let r=e[n%e.length],i=n>=e.length?n*19%36-18:0,a=n>=e.length?n*13%28-14:0;return{id:t,x:Math.round(r.x+i),y:Math.round(r.y+a),s:r.s,r:r.r}}var n=[{id:`rose-red`,name:`Mawar Merah`,meaning:`Cinta & Ketulusan`,color:`#e11d48`,accentColor:`#9f1239`},{id:`rose-pink`,name:`Mawar Pink`,meaning:`Kasih Sayang & Kekaguman`,color:`#f472b6`,accentColor:`#db2777`},{id:`tulip-yellow`,name:`Tulip Kuning`,meaning:`Keceriaan & Harapan`,color:`#facc15`,accentColor:`#ca8a04`},{id:`sunflower`,name:`Matahari`,meaning:`Kehangatan & Kebahagiaan`,color:`#f59e0b`,accentColor:`#78350f`},{id:`lily-white`,name:`Lily Putih`,meaning:`Kesucian & Kedamaian`,color:`#f8fafc`,accentColor:`#cbd5e1`},{id:`lavender`,name:`Lavender`,meaning:`Ketenangan & Keanggunan`,color:`#a855f7`,accentColor:`#7e22ce`},{id:`daisy`,name:`Daisy`,meaning:`Kesetiaan & Awal Baru`,color:`#ffffff`,accentColor:`#fbbf24`},{id:`babys-breath`,name:`Baby's Breath`,meaning:`Kelembutan Abadi`,color:`#f1f5f9`,accentColor:`#94a3b8`}],r=[{id:`kraft`,name:`Kraft Klasik`,mainColor:`#d4a373`,innerColor:`#e9c496`,shadowColor:`#b07d4f`,textColor:`#4a3525`},{id:`blush`,name:`Pastel Pink`,mainColor:`#fbcfe8`,innerColor:`#fdf2f8`,shadowColor:`#f472b6`,textColor:`#831843`},{id:`cream`,name:`Cream Elegan`,mainColor:`#f5efe6`,innerColor:`#ffffff`,shadowColor:`#d6ccc2`,textColor:`#44403c`},{id:`sage`,name:`Sage Green`,mainColor:`#b7c9b5`,innerColor:`#dce6db`,shadowColor:`#8fa88c`,textColor:`#2c3e2a`},{id:`lilac`,name:`Soft Lilac`,mainColor:`#ddd6fe`,innerColor:`#f5f3ff`,shadowColor:`#a78bfa`,textColor:`#4c1d95`}],i=[{id:`crimson`,name:`Merah Marun`,color:`#be123c`,darkColor:`#881337`},{id:`champagne`,name:`Champagne`,color:`#d4af37`,darkColor:`#a16207`},{id:`rose`,name:`Dusty Rose`,color:`#f472b6`,darkColor:`#db2777`},{id:`ivory`,name:`Ivory`,color:`#e7e5e4`,darkColor:`#a8a29e`},{id:`emerald`,name:`Emerald`,color:`#059669`,darkColor:`#065f46`}],a=[{id:`romantic`,name:`Romantis`,bg:`#fff1f2`,border:`#fecdd3`,accent:`#e11d48`,text:`#4c0519`},{id:`warm`,name:`Hangat`,bg:`#fffbeb`,border:`#fde68a`,accent:`#d97706`,text:`#451a03`},{id:`botanical`,name:`Botanical`,bg:`#f0fdf4`,border:`#bbf7d0`,accent:`#15803d`,text:`#052e16`},{id:`minimal`,name:`Minimalis`,bg:`#ffffff`,border:`#e2e8f0`,accent:`#334155`,text:`#0f172a`}],o={flowers:[`rose-red`,`rose-pink`,`rose-red`,`babys-breath`,`tulip-yellow`,`rose-pink`,`rose-red`,`babys-breath`,`lily-white`,`rose-pink`,`tulip-yellow`,`rose-red`,`babys-breath`,`lavender`,`rose-pink`].map((e,n)=>t(e,n)),wrap:`kraft`,ribbon:`crimson`,to:`Kamu yang Spesial`,from:`Seseorang`,message:`Semoga hari-harimu selalu seindah dan seharum bunga-bunga ini. Terima kasih sudah selalu ada!`,cardTheme:`romantic`};function s(e){let t=JSON.stringify(e),n=new TextEncoder().encode(t),r=``;for(let e=0;e<n.length;e++)r+=String.fromCharCode(n[e]);return btoa(r).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}function c(e){try{let n=e.replace(/-/g,`+`).replace(/_/g,`/`);for(;n.length%4;)n+=`=`;let r=atob(n),i=new Uint8Array(r.length);for(let e=0;e<r.length;e++)i[e]=r.charCodeAt(e);let a=new TextDecoder().decode(i),s=JSON.parse(a);return!s||!Array.isArray(s.flowers)?null:{flowers:s.flowers.slice(0,40).map((e,n)=>{if(typeof e==`string`)return t(e,n);let r=e;return{id:typeof r.id==`string`?r.id:`rose-red`,x:typeof r.x==`number`?r.x:200,y:typeof r.y==`number`?r.y:180,s:typeof r.s==`number`?r.s:1,r:typeof r.r==`number`?r.r:0}}),wrap:s.wrap||o.wrap,ribbon:s.ribbon||o.ribbon,to:typeof s.to==`string`?s.to:o.to,from:typeof s.from==`string`?s.from:o.from,message:typeof s.message==`string`?s.message:o.message,cardTheme:s.cardTheme||o.cardTheme}}catch{return null}}function l(e){let t={"rose-red":{w:72,h:72,y:-36},"rose-pink":{w:72,h:72,y:-36},"tulip-yellow":{w:66,h:82,y:-44},sunflower:{w:78,h:78,y:-39},"lily-white":{w:78,h:82,y:-41},lavender:{w:68,h:86,y:-48},daisy:{w:70,h:70,y:-35},"babys-breath":{w:78,h:80,y:-40}}[e]||{w:72,h:72,y:-36};return`<image href="/flowers/${e}.png" x="${-t.w/2}" y="${t.y}" width="${t.w}" height="${t.h}" preserveAspectRatio="xMidYMid meet" />`}function u(e,t=-1,n=!1){let a=r.find(t=>t.id===e.wrap)||r[0],o=i.find(t=>t.id===e.ribbon)||i[0],s=e.flowers.slice(0,40).map((e,r)=>{let i=n&&r===t,a=n?`cursor: grab;`:``,o=i?`<circle cx="0" cy="0" r="38" fill="rgba(190, 18, 60, 0.08)" stroke="#be123c" stroke-width="2" stroke-dasharray="5 4" />`:``;return`<g data-flower-idx="${r}" style="${a}" transform="translate(${e.x}, ${e.y}) rotate(${e.r}) scale(${e.s})">${l(e.id)}${o}</g>`}).join(``);return`
<svg viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg" class="w-full h-full select-none">
  <defs>
    <filter id="bouquetShadow" x="-15%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#3f221d" flood-opacity="0.14" />
    </filter>
    <filter id="petalShadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#2d1a16" flood-opacity="0.18" />
    </filter>

    <!-- Paper Gradients -->
    <linearGradient id="wrapMainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${a.innerColor}" />
      <stop offset="55%" stop-color="${a.mainColor}" />
      <stop offset="100%" stop-color="${a.shadowColor}" />
    </linearGradient>
    <linearGradient id="wrapBackGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${a.mainColor}" />
      <stop offset="100%" stop-color="${a.shadowColor}" />
    </linearGradient>
    <linearGradient id="wrapSheen" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45" />
      <stop offset="50%" stop-color="#ffffff" stop-opacity="0.08" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.3" />
    </linearGradient>

    <!-- Ribbon Gradients -->
    <linearGradient id="ribbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${o.color}" />
      <stop offset="60%" stop-color="${o.darkColor}" />
      <stop offset="100%" stop-color="${o.color}" />
    </linearGradient>

    <!-- Flower Gradients -->
    <radialGradient id="roseRedOuter" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#f43f5e" />
      <stop offset="60%" stop-color="#e11d48" />
      <stop offset="100%" stop-color="#9f1239" />
    </radialGradient>
    <radialGradient id="roseRedMid" cx="45%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#e11d48" />
      <stop offset="100%" stop-color="#881337" />
    </radialGradient>
    <radialGradient id="roseRedDeep" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#be123c" />
      <stop offset="100%" stop-color="#4c0519" />
    </radialGradient>
    <linearGradient id="roseRedLight" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fda4af" />
      <stop offset="100%" stop-color="#e11d48" />
    </linearGradient>

    <radialGradient id="rosePinkOuter" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fbcfe8" />
      <stop offset="55%" stop-color="#f472b6" />
      <stop offset="100%" stop-color="#db2777" />
    </radialGradient>
    <radialGradient id="rosePinkMid" cx="45%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#f472b6" />
      <stop offset="100%" stop-color="#be185d" />
    </radialGradient>
    <radialGradient id="rosePinkDeep" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#db2777" />
      <stop offset="100%" stop-color="#831843" />
    </radialGradient>

    <linearGradient id="tulipMain" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="55%" stop-color="#facc15" />
      <stop offset="100%" stop-color="#ca8a04" />
    </linearGradient>
    <linearGradient id="tulipBack" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fde047" />
      <stop offset="100%" stop-color="#a16207" />
    </linearGradient>
    <linearGradient id="tulipLight" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fef9c3" />
      <stop offset="100%" stop-color="#facc15" />
    </linearGradient>

    <linearGradient id="sunPetal" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fde047" />
      <stop offset="65%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#b45309" />
    </linearGradient>
    <radialGradient id="sunCenter" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#78350f" />
      <stop offset="70%" stop-color="#451a03" />
      <stop offset="100%" stop-color="#270e02" />
    </radialGradient>

    <linearGradient id="lilyPetalFront" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="80%" stop-color="#f8fafc" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
    <linearGradient id="lilyPetalBack" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f1f5f9" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>

    <radialGradient id="daisyCenter" cx="40%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#fde047" />
      <stop offset="65%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#b45309" />
    </radialGradient>
  </defs>

  <g filter="url(#bouquetShadow)">
    <!-- 1. Korean-Style Tall Fanned Back Wrapping Paper Sheets -->
    <!-- Far Left Diamond Sheet -->
    <path d="M185,330 L42,175 L108,85 L200,175 Z" fill="url(#wrapBackGrad)" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.7" />
    <!-- Far Right Diamond Sheet -->
    <path d="M215,330 L358,175 L292,85 L200,175 Z" fill="url(#wrapBackGrad)" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.7" />
    <!-- Center Crown Sheet -->
    <path d="M175,330 L118,68 L200,42 L282,68 L225,330 Z" fill="url(#wrapMainGrad)" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.8" />
    <!-- Mid Left & Right Soft Translucent Layers -->
    <path d="M185,335 L68,145 L145,92 L205,235 Z" fill="${a.innerColor}" opacity="0.88" stroke="${a.shadowColor}" stroke-width="0.8" />
    <path d="M215,335 L332,145 L255,92 L195,235 Z" fill="${a.innerColor}" opacity="0.88" stroke="${a.shadowColor}" stroke-width="0.8" />

    <!-- 2. Inner Soft White Tissue Paper Ruffles (hugs the flowers) -->
    <path d="M105,195 Q135,120 200,115 Q265,120 295,195 Q250,285 200,320 Q150,285 105,195 Z" fill="#ffffff" opacity="0.78" />

    <!-- 3. Lush Eucalyptus & Fern Greenery Framing -->
    <g fill="#4d7c0f" opacity="0.9">
      <ellipse cx="98" cy="145" rx="14" ry="30" transform="rotate(-40 98 145)" />
      <ellipse cx="302" cy="145" rx="14" ry="30" transform="rotate(40 302 145)" />
      <ellipse cx="132" cy="100" rx="12" ry="26" transform="rotate(-22 132 100)" fill="#65a30d" />
      <ellipse cx="268" cy="100" rx="12" ry="26" transform="rotate(22 268 100)" fill="#65a30d" />
      <ellipse cx="86" cy="200" rx="12" ry="26" transform="rotate(-55 86 200)" fill="#3f6212" />
      <ellipse cx="314" cy="200" rx="12" ry="26" transform="rotate(55 314 200)" fill="#3f6212" />
      <ellipse cx="200" cy="86" rx="11" ry="24" fill="#65a30d" />
    </g>

    <!-- 4. Lush Dome of Flowers -->
    <g filter="url(#petalShadow)">${s}</g>

    <!-- 5. Flared Lower Paper Skirt (Hourglass silhouette below ribbon) -->
    <path d="M168,332 L112,442 Q200,462 288,442 L232,332 Z" fill="url(#wrapBackGrad)" stroke="#ffffff" stroke-width="1.2" stroke-opacity="0.6" />
    <path d="M174,335 L138,446 Q200,458 262,446 L226,335 Z" fill="${a.innerColor}" opacity="0.55" />

    <!-- 6. Front Overlapping Diagonal Korean V-Folds (covers stems completely!) -->
    <!-- Left Front Fold -->
    <path d="M72,202 Q135,248 212,335 L168,338 Q112,282 72,202 Z" fill="url(#wrapMainGrad)" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.85" />
    <!-- Right Front Fold -->
    <path d="M328,202 Q265,248 188,335 L232,338 Q288,282 328,202 Z" fill="url(#wrapMainGrad)" stroke="#ffffff" stroke-width="1.4" stroke-opacity="0.85" />
    <!-- Center Soft Front Collar -->
    <path d="M112,248 Q200,290 288,248 L230,336 Q200,346 170,336 Z" fill="url(#wrapMainGrad)" opacity="0.96" />
    <path d="M112,248 Q200,290 288,248 L230,336 Q200,346 170,336 Z" fill="url(#wrapSheen)" />

    <!-- 7. Glossy Satin Ribbon Band, Bow & Long Flowing Tails -->
    <!-- Ribbon Waist Band -->
    <rect x="164" y="324" width="72" height="20" rx="6" fill="url(#ribbonGrad)" />
    <rect x="164" y="328" width="72" height="5" rx="2" fill="#ffffff" opacity="0.25" />

    <!-- Long Flowing Ribbon Tails -->
    <path d="M194,340 Q176,395 152,452 L172,446 Q190,398 200,344 Z" fill="${o.darkColor}" />
    <path d="M206,340 Q224,395 248,454 L228,448 Q210,398 200,344 Z" fill="${o.color}" />
    <path d="M206,340 Q224,395 248,454 L240,451 Q218,395 202,342 Z" fill="#ffffff" opacity="0.22" />

    <!-- Lush Bow Loops -->
    <g transform="translate(200, 334)">
      <!-- Left Loop -->
      <path d="M-4,0 C-56,-32 -66,24 -4,8 Z" fill="url(#ribbonGrad)" stroke="${o.darkColor}" stroke-width="0.8" />
      <path d="M-8,-2 C-42,-18 -46,10 -8,4 Z" fill="#ffffff" opacity="0.2" />
      <!-- Right Loop -->
      <path d="M4,0 C56,-32 66,24 4,8 Z" fill="url(#ribbonGrad)" stroke="${o.darkColor}" stroke-width="0.8" />
      <path d="M8,-2 C42,-18 46,10 8,4 Z" fill="#ffffff" opacity="0.2" />
      <!-- Center Knot -->
      <rect x="-10" y="-9" width="20" height="18" rx="6" fill="${o.darkColor}" />
      <rect x="-7" y="-6" width="14" height="5" rx="2.5" fill="#ffffff" opacity="0.28" />
    </g>
  </g>
</svg>`}export{t as a,n as i,a as n,c as o,o as r,s,u as t};