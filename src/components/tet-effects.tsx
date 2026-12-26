import type { CSSProperties } from "react";

export function TetEffects() {
  return <div className="tet-effects" aria-hidden="true">
    <div className="tet-lanterns">{[0,1,2,3].map(i => <span key={i} className="tet-lantern" style={{"--i": i} as CSSProperties}><i /></span>)}</div>
    {Array.from({length:24}, (_,i) => <span key={i} className="tet-petal" style={{left:`${i*37%100}%`, "--duration":`${12+i%9}s`, "--delay":`${-i*1.7}s`, "--petal": i%2 ? "#ef9aaa" : "#f6c856"} as CSSProperties} />)}
    {[0,1,2].map(i => <div key={i} className="tet-firework" style={{left:`${18+i*32}%`, "--delay":`${i*3}s`} as CSSProperties}>{Array.from({length:12},(_,j)=><i key={j} style={{transform:`rotate(${j*30}deg)`}} />)}</div>)}
  </div>;
}
export function TetRecord() {
  return <span className="vinyl-record" aria-hidden="true"><svg className="vinyl-label" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#801d2b" stroke="#e9bc65" strokeWidth="2" />{[0,72,144,216,288].map(a=><ellipse key={a} cx="50" cy="33" rx="12" ry="19" fill="#eec15b" transform={`rotate(${a} 50 50)`} />)}<circle cx="50" cy="50" r="7" fill="#8c2930" /><circle cx="50" cy="50" r="3" fill="#fff3cf" /></svg></span>;
}
