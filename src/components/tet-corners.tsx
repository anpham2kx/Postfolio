/** Original vector illustrations, composed specifically for the four Tet corners. */
export function TetCorners() {
  return <div className="tet-corners" aria-hidden="true">{["top-left","top-right","bottom-left","bottom-right"].map((corner,index) => {
    const top=index<2;
    const yellow=index%2===1;
    const id=`tet-corner-${index}`;
    return <svg key={corner} className={`tet-corner ${corner}`} viewBox="0 0 320 260" focusable="false">
      <defs>
        <radialGradient id={`${id}-silk`}><stop stopColor="#ffbe5b"/><stop offset=".48" stopColor="#e85b35"/><stop offset="1" stopColor="#a91f30"/></radialGradient>
        <radialGradient id={`${id}-flower`}><stop stopColor={yellow?"#ffe4a0":"#fff0ec"}/><stop offset="1" stopColor={yellow?"#edb82e":"#ee9dac"}/></radialGradient>
      </defs>
      <g fill="none" stroke="#d5a74e" opacity=".22">
        {[96,108,122].map(r=><circle key={r} cx="15" cy={top?15:245} r={r}/>)}
        {Array.from({length:16},(_,i)=><path key={i} d="M15 137l5 11-5 7-5-7Z" transform={`rotate(${i*22.5} 15 ${top?15:245})`}/>)}
      </g>
      <g transform={top?undefined:"translate(0 260) scale(1 -1)"}>
        <path d="M-15 10Q65 53 146 48T285 4M38 31Q43 92 98 119M121 49Q151 86 216 105" fill="none" stroke="#705335" strokeWidth="9" strokeLinecap="round"/>
        <path d="M-15 8Q65 48 146 44T285 2" fill="none" stroke="#b88b52" strokeWidth="2"/>
        {[ [35,28],[76,45],[119,47],[163,44],[202,29],[252,14],[60,85],[98,116],[154,83],[209,104] ].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${i*23})`}>
          <path d="M8 5Q33-13 38-8Q28 11 8 5" fill="#5d7c39"/>
          {[0,72,144,216,288].map(a=><ellipse key={a} cx="0" cy="-10" rx="8" ry="12" fill={`url(#${id}-flower)`} transform={`rotate(${a})`}/>)}
          <circle r="4" fill="#bc7131"/>
          {[0,60,120,180,240,300].map(a=><circle key={a} cx="0" cy="-5" r="1" fill="#fff0ac" transform={`rotate(${a})`}/>)}
        </g>)}
      </g>
      {top ? <>
        {[ [69,123,1],[176,99,.72],[248,65,.54] ].map(([x,y,s],i)=><g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0-65v30" stroke="#e8c377"/>
          <rect x="-10" y="-37" width="20" height="7" rx="2" fill="#dfb45f"/>
          <ellipse rx="33" ry="38" fill={`url(#${id}-silk)`} stroke="#e9bd68" strokeWidth="1.5"/>
          {[-22,-11,0,11,22].map(n=><ellipse key={n} rx={Math.abs(n)+4} ry="37" fill="none" stroke="#ffe19a" strokeWidth=".8" opacity=".5"/>)}
          <rect x="-10" y="33" width="20" height="6" rx="2" fill="#d8ac57"/>
          <path d="M0 39v19m-4-7v18m4-18v20m4-20v18" stroke="#e7bd69" strokeWidth="2"/>
        </g>)}
        <g fill="#edcd83"><path d="M172 184q-22-5-38-23l23 8 13 7 23-15-10 20 20 5-22 3-17 15 8-20Z"/><path d="M265 146q-17-3-28-16l18 6 8 5 17-10-8 15 15 4-17 1-12 11Z"/></g>
      </> : <>
        <g transform="translate(39 191) rotate(-16)"><rect x="-23" y="-40" width="55" height="73" rx="4" fill="#bf3032" stroke="#e5b75f" strokeWidth="2"/><path d="M-22-36 4-13 31-36" fill="#ef6545" stroke="#f4c875"/><circle cx="4" cy="-13" r="6" fill="#f2ce72"/><path d="m5 2 14 14-14 14-14-14Z" fill="none" stroke="#e6b763"/></g>
        <g transform="translate(105 207) rotate(12)"><rect x="-24" y="-44" width="53" height="71" rx="4" fill="#d04436" stroke="#e5b75f" strokeWidth="2"/><path d="m-23-40 25 22 26-22" fill="#f1744c" stroke="#edc06b"/><circle cy="-18" r="6" fill="#f0c66c"/></g>
        <g transform="translate(194 212)"><path d="m-30-19 35-15 33 20-34 17Z" fill="#648348" stroke="#e6c583"/><path d="m-30-19 34 22v32l-34-21Z" fill="#335c3e" stroke="#e6c583"/><path d="m4 3 34-17v31L4 35Z" fill="#466d3e" stroke="#e6c583"/><path d="m-13-26 35 22v30M22-24-12-7v32" fill="none" stroke="#e9d3a0" strokeWidth="3"/></g>
        <g transform="translate(270 225) rotate(-15)"><path d="M-31-14a32 32 0 0 0 62 0Z" fill="#367344" stroke="#b0bb65" strokeWidth="3"/><path d="M-27-13a28 28 0 0 0 54 0Z" fill="#ef685b"/>{[-14,0,14].map(n=><ellipse key={n} cx={n} cy={n===0?1:-5} rx="1.5" ry="3" fill="#472e29"/>)}</g>
        {[143,165,293].map((x,i)=><g key={x} transform={`translate(${x} ${243-i*12})`}><circle r="10" fill="#e7b853" stroke="#ffe3a0"/><path d="M-3-3h6v6h-6Z" fill="#9a552b"/></g>)}
      </>}
      {[ [16,150],[114,146],[285,103],[226,177] ].map(([x,y],i)=><path key={i} d={`M${x} ${(y ?? 0)-4}v8m-4-4h8`} stroke="#f8dca0" opacity=".7"/>)}
    </svg>;
  })}</div>;
}

