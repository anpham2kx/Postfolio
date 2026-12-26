import type { CSSProperties } from "react";
import { TetCorners } from "./tet-corners";

export function TetEffects() {
  return <><TetCorners /><div className="tet-sky" aria-hidden="true">
    {Array.from({length:14}, (_,i) => <span className="tet-sky-lantern" key={i} style={{left:`${3+i*29%94}%`, "--duration":`${22+i%7*3}s`, "--delay":`${-i*3.9}s`, "--size":`${18+i%4*7}px`, "--drift":`${i%2 ? -65:75}px`} as CSSProperties}><i /></span>)}
    {Array.from({length:12},(_,i) => <div key={i} className="tet-firework" style={{left:`${6+i*29%90}%`, top:`${5+i*17%52}%`, "--duration":`${5+i%4}s`, "--delay":`${-i*1.31}s`, "--spark":["#ffce70","#f594b7","#a1e3d3","#e5bcff"][i%4]} as CSSProperties}>{Array.from({length:18},(_,j)=><i key={j} style={{transform:`rotate(${j*20}deg)`}} />)}</div>)}
  </div><div className="tet-effects" aria-hidden="true">
    <div className="tet-lanterns">{[0,1,2,3].map(i => <span key={i} className="tet-lantern" style={{"--i": i} as CSSProperties}><i /></span>)}</div>
    {Array.from({length:24}, (_,i) => <span key={i} className="tet-petal" style={{left:`${i*37%100}%`, "--duration":`${12+i%9}s`, "--delay":`${-i*1.7}s`, "--petal": i%2 ? "#ef9aaa" : "#f6c856"} as CSSProperties} />)}
  </div></>;
}
export function TetRecord() {
  return <span className="vinyl-record" aria-hidden="true"><svg className="vinyl-label" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="#801d2b" stroke="#e9bc65" strokeWidth="2" />{[0,72,144,216,288].map(a=><ellipse key={a} cx="50" cy="33" rx="12" ry="19" fill="#eec15b" transform={`rotate(${a} 50 50)`} />)}<circle cx="50" cy="50" r="7" fill="#8c2930" /><circle cx="50" cy="50" r="3" fill="#fff3cf" /></svg></span>;
}
