"use client";
import { useEffect, useRef } from "react";

type Spark = { x:number; y:number; vx:number; vy:number; life:number; age:number; hue:number; trail:[number,number][]; rocket:boolean; target:number };
export function TetFireworks() {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;
    const ctx=canvas?.getContext("2d");
    if(!canvas||!ctx) return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    let width=0,height=0,frame=0,last=0,next=0;
    let sparks:Spark[]=[];
    const resize=()=>{width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio,1.5);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);sparks=[];};
    resize();
    const burst=(x:number,y:number,hue:number)=>{
      const count=width<760?52:100;
      for(let i=0;i<count;i++){
        const angle=Math.PI*2*i/count;
        const speed=(45+Math.random()*130)*(width<760?.65:1);
        sparks.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1.5+Math.random()*1.1,age:0,hue:hue+Math.random()*12,trail:[],rocket:false,target:0});
      }
    };
    const launch=()=>{
      const x=width*(.04+Math.random()*.92);
      sparks.push({x,y:height+10,vx:(Math.random()-.5)*24,vy:-height*(.6+Math.random()*.3),life:3,age:0,hue:32+Math.random()*18,trail:[],rocket:true,target:height*(.08+Math.random()*.45)});
    };
    const tick=(now:number)=>{
      frame=0;
      if(document.hidden||motion.matches){last=0;ctx.clearRect(0,0,width,height);return;}
      const dt=Math.min((now-last)/1000||.016,.04);last=now;
      ctx.clearRect(0,0,width,height);
      next-=dt;
      if(next<=0){launch();next=width<760?.85: .4+Math.random()*.45;}
      ctx.globalCompositeOperation="lighter";
      const survivors:Spark[]=[];
      const explosions:Spark[]=[];
      for(const s of sparks){
        s.age+=dt;
        if(s.age>=s.life)continue;
        s.trail.unshift([s.x,s.y]);if(s.trail.length>(s.rocket?12:7))s.trail.pop();
        s.x+=s.vx*dt;s.y+=s.vy*dt;
        if(s.rocket){if(s.y<=s.target){explosions.push(s);continue;}}
        else {const drag=Math.exp(-.7*dt);s.vx*=drag;s.vy=s.vy*drag+42*dt;}
        const alpha=Math.pow(1-s.age/s.life,.7);
        for(let i=s.trail.length-1;i>0;i--){
          const a=s.trail[i],b=s.trail[i-1];if(!a||!b)continue;
          ctx.strokeStyle=`hsla(${s.hue},95%,${s.rocket?80:72}%,${alpha*(1-i/s.trail.length)*.6})`;
          ctx.lineWidth=s.rocket?1.7:1;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
        }
        ctx.fillStyle=`hsla(${s.hue},90%,85%,${alpha*(s.age>1.3?.65+Math.random()*.35:1)})`;
        ctx.beginPath();ctx.arc(s.x,s.y,s.rocket?1.5:1.1,0,Math.PI*2);ctx.fill();
        survivors.push(s);
      }
      sparks=survivors;
      for(const s of explosions)burst(s.x,s.y,s.hue);
      if(sparks.length>1000)sparks.splice(0,sparks.length-1000);
      ctx.globalCompositeOperation="source-over";
      frame=requestAnimationFrame(tick);
    };
    const resume=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=0;if(!motion.matches&&!document.hidden)frame=requestAnimationFrame(tick);else ctx.clearRect(0,0,width,height);};
    resume();addEventListener("resize",resize);document.addEventListener("visibilitychange",resume);motion.addEventListener("change",resume);
    return()=>{cancelAnimationFrame(frame);removeEventListener("resize",resize);document.removeEventListener("visibilitychange",resume);motion.removeEventListener("change",resume);};
  },[]);
  return <canvas ref={ref} className="tet-fireworks-canvas" aria-hidden="true" />;
}
