(function(global){
"use strict";
const TAU=Math.PI*2;
function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
function drawScene(ctx,width,height,scene,seconds){
 const t=Math.max(0,seconds),duration=Math.max(1,Number(scene.duration)||6),p=clamp(t/duration,0,1);
 const sky=ctx.createLinearGradient(0,0,0,height);sky.addColorStop(0,"#152641");sky.addColorStop(1,"#42616a");ctx.fillStyle=sky;ctx.fillRect(0,0,width,height);
 ctx.fillStyle="#d9bd83";ctx.globalAlpha=.8;ctx.beginPath();ctx.arc(width*.78,height*.22,42,0,TAU);ctx.fill();ctx.globalAlpha=1;
 for(let i=0;i<7;i++){const x=(i*177+35)%width;const h=125+(i%3)*45;ctx.fillStyle=i%2?"#142f35":"#1b3d3b";ctx.beginPath();ctx.moveTo(x,height*.72-h);ctx.lineTo(x-65,height*.72+35);ctx.lineTo(x+65,height*.72+35);ctx.closePath();ctx.fill()}
 ctx.fillStyle="#263e36";ctx.fillRect(0,height*.72,width,height*.28);
 const mode=scene.motion||"walk";let x=width*.5,y=height*.70,phase=t*5,step=0,arm=0;
 if(mode==="walk"){x=width*(.16+.68*p);step=Math.sin(phase)*.55;y+=Math.abs(Math.sin(phase)) * -9;arm=Math.sin(phase)*.5}
 if(mode==="run"){x=width*(.16+.68*p);step=Math.sin(phase*1.4)*.9;y+=Math.abs(Math.sin(phase*1.4))*-19;arm=Math.sin(phase)*.9}
 if(mode==="jump"){x=width*(.25+.5*p);y-=Math.sin(p*Math.PI)*115;step=Math.sin(phase)*.12;arm=-.9}
 if(mode==="wave"){arm=Math.sin(t*4)*.9}
 if(mode==="idle"){step=Math.sin(t*2)*.04}
 const s=1.55;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 ctx.strokeStyle="#17202b";ctx.lineWidth=8;ctx.lineCap="round";ctx.lineJoin="round";
 const hipY=-48,shoulderY=-104,headY=-132;
 ctx.fillStyle="#d9a276";ctx.beginPath();ctx.arc(0,headY,17,0,TAU);ctx.fill();
 ctx.fillStyle="#26364e";ctx.fillRect(-17,headY-4,34,7);
 ctx.strokeStyle="#d7e5ee";ctx.lineWidth=13;ctx.beginPath();ctx.moveTo(0,shoulderY);ctx.lineTo(0,hipY);ctx.stroke();
 ctx.strokeStyle="#d9a276";ctx.lineWidth=8;
 ctx.beginPath();ctx.moveTo(0,shoulderY+8);ctx.lineTo(-22+arm*8,-76);ctx.lineTo(-20+arm*12,-57);ctx.stroke();
 ctx.beginPath();ctx.moveTo(0,shoulderY+8);ctx.lineTo(22-arm*15,-78);ctx.lineTo(24-arm*18,-58);ctx.stroke();
 ctx.strokeStyle="#26364e";ctx.lineWidth=10;
 ctx.beginPath();ctx.moveTo(0,hipY);ctx.lineTo(-13+step*17,-20);ctx.lineTo(-17+step*24,0);ctx.stroke();
 ctx.beginPath();ctx.moveTo(0,hipY);ctx.lineTo(13-step*17,-20);ctx.lineTo(17-step*24,0);ctx.stroke();
 ctx.restore();
 ctx.fillStyle="#f0f4ed";ctx.font="bold 22px system-ui";ctx.fillText(String(scene.title||"Adegan").slice(0,50),30,42);
 const caption=String(scene.text||"").slice(0,90);ctx.font="16px system-ui";ctx.fillStyle="#e3e9e7";ctx.fillText(caption,30,height-25);
}
function totalDuration(scenes){return scenes.reduce((sum,s)=>sum+Math.max(1,Number(s.duration)||6),0)}
global.SamoedraEngine={drawScene,totalDuration,clamp};
})(window);