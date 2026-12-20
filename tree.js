/* Aurora Fir · snow under the Milky Way */
(function(host){
'use strict';
const {sin,cos,sqrt,pow,abs,max,min,exp,PI}=Math,T=2*PI;
const spec={
 ice:true,
 palette:[[208,240,255],[86,160,249],[139,204,255],[255,212,142],[255,249,217],[65,176,197],[127,133,236]],
 plant({boughs,R,random,normal,polar,lamp,add,quality:q,clip,ramp}){
   // The filament sprays have a shared wooden axis and separate drooping tips.
   for(let j=0;j<15;j++){
     const v=min(1,j/12.6),root=.992-.70*v-.086*max(0,j-12)/2,rad=.023+.344*pow(v,1.11);
     const arms=11+Math.round(15*v);
     for(let k=0;k<arms;k++){
       const bearing=T*k/arms+.328*j+.16*normal(),d=rad*random(.82,1.1);
       const y0=root+normal()*.029,dy=.077+.151*v+normal()*.028,bend=normal()*.23;
       if(j>1&&(k+j)%4!==2)boughs.push({d,bearing,bend,y0,dy,v,salt:k+31*j});
       const amount=(10+16*v)*q;
       for(let f=0;f<amount;f++){
          const start=random(.13,.96),length=random(.12,.48),tilt=random(-.27,.27);
          const tip=random(.012,.065)*(.36+v),hue=R()<.3?1:R()<.23?2:R()<.34?5:0;
          const depth=R(),hot=R()<.085;
          for(let n=0;n<21;n++){
             const u=(n+R())/21,o=start+u*length*(1.12-start*.5);
             let y=y0-dy*(.40*o+.6*o*o)-tip*u*u+.002*normal();
             let radius=d*o*(1+.018*normal());
             let a=bearing+tilt*u+bend*o*o+.013*normal();
             polar(radius,a,y,hue,(hot?437:115)*(.5+depth)*(1.36-u*.71),0,.65);
          }
       }
       if(j>1)lamp(d,bearing+bend,y0-dy,R()<.88?0:4,random(.005,.021),0,R()<.15?1:0)
     }
   }
   for(let i=0;i<36400*q;i++){
      const v=R()**.59,r=.313*v*(.1+.92*sqrt(R())),a=R()*T;
      polar(r,a,1-v*.972, R()<.3?6:R()<.78?1:2,random(53,316),0,.83)
   }
   // A narrow garland and a parallel silver thread drift in and out of view.
   for(let i=0;i<17600*q;i++){
      const v=R(),a=.83+T*(v*4.32+.028*sin(3*T*v)),hot=R()<.22;
      const fray=R()<.088?.028:.0022;
      const r=.022+.383*v**1.04+normal()*fray;
      const y=.991-.946*v+.013*v*cos(a*3+v*5)+normal()*fray*.81;
      polar(r,a,y,hot?4:0,hot?398:139,1,.41,v)
   }
   for(let i=0;i<148;i++){
      const v=(i+.55)/148,a=T*(v*5.56-.039*cos(v*T*2))-.2,r=.011+.339*v;
      const y=.993-v*.912+.035*v*cos(2*a+.8);
      const n=(v*.003+.00136)*random(.5,1.64);
      lamp(r,a,y,i%3?4:3,n*(i%11?3:6),0,i%9===1?1:0);
      if(i%3===0)lamp(r,a,y,i%4?0:3,n*1.91,0,4)
   }
   for(let i=0;i<7450*q;i++){
      const v=R(),a=T*(v*5.56-.039*cos(v*T*2))-.2,r=.011+.339*v;
      polar(r+.004*normal(),a,.993-v*.912+.035*v*cos(2*a+.8)+normal()*.004,R()<.57?4:3,385,0,.91);
   }
   for(let i=0;i<980*q;i++){
      const v=R(),a=R()*T,r=v**.61*.204;
      polar(r,a,1.017-.115*v*v*R()**3+normal()*.006, R()<.65?0:2,random(34,1200),3,.92);
   }
   // Distant suspended ice crystals, caustics and broken ripples.
   for(let i=0;i<32900*q;i++){
      const r=.116+1.94*R()**1.18,a=R()*T;
      polar(r,a,-.035+normal()*.016, R()<.2?0:R()<.62?2:1,random(95,680)*exp(-r*1.31),2,.83,r)
   }
   for(let i=0;i<18300*q;i++){
      let m=i%4,r=[.29,.337,.485,.731][m]+.011*normal(),a=R()*T;
      polar(r,a,-.028+normal()*.002, m===1?4:m===2?2:1,random(10,267)*(.51+.47*cos(a*4+r*8)),2,.55,r);
   }
   for(let i=0;i<256;i++){
      const v=R();lamp(v**.82*.349,R()*T,1-v*.953,R()<.7?0:4,random(.003,.019),0,R()<.17?2:0);
   }
 },
 camera(t,k,port){
    return {h:port?.592:.676+.036*cos(t),w:1.027,center:port?.475:.472,pitch:.091+.043*sin(t),perspective:.221,turns:[t-.32,-t+.14*sin(2*t),-t,2*t],star:.052,sweep:.48-.529*cos(2*t),ripple:.35-.31*cos(t*2)};
 },
 back({c,art,W,H,portrait,theta:t,rad,cy,cx,tint,flare}){
    const sky=art.galaxy,aspect=sky.width/sky.height;
    const h=max(H*(portrait?.91:.98),W/aspect)*1.118,w=h*aspect;
    const horizon=cy+.56*rad;
    c.fillStyle='#010106';c.fillRect(0,0,W,H);
    c.globalAlpha=(portrait?.65:.71)+.034*cos(t);
    c.drawImage(sky,(portrait?W*.123-.373*w:(W-w)*.5)+min(.017*w,.033*H)*sin(t),-.052*h,w,h);
    c.globalCompositeOperation='multiply';c.globalAlpha=.89;c.fillStyle='#9fbdf9';c.fillRect(0,0,W,H);
    c.globalCompositeOperation='source-over';
    c.globalAlpha=1;
    const shade=c.createLinearGradient(0,.27*H,0,.8*H);
    shade.addColorStop(0,'#00010800');shade.addColorStop(.64,'#00010742');shade.addColorStop(1,'#000105');
    c.fillStyle=shade;c.fillRect(0,0,W,H);
    c.globalCompositeOperation='lighter';
    tint(cx,cy,rad*.535,rad*.73,'9,21,59',.36);
    tint(cx,horizon,rad*1.35,rad*.065,'46,102,194',.28+.17*flare);
    tint(cx,horizon,rad*.6,rad*.16,'26,54,112',.32);
    // Thin, short-lived meteors behind the fir. Their tails follow a single trajectory.
    for(let i=0;i<5;i++){
       const q=((t/T+.218*i+.02)%1)*13.2;
       if(q>1.3)continue;
       const src=[.28,.96,.46,.99,.31][i],y0=[.07,.15,.18,.03,.35][i];
       const reach=.26*min(W,H),x0=src*W-q*reach,y=y0*H+q*reach*.67;
       const k=max(0,min(1,q*5,(1.3-q)*2.1));
       const g=c.createLinearGradient(x0,y,x0+.56*reach,y-.375*reach);
       g.addColorStop(0,'#e3f7ffff');g.addColorStop(.21,'#b7d9ff99');g.addColorStop(1,'#9ccfff00');
       c.globalAlpha=.83*k;c.strokeStyle=g;c.lineWidth=max(.71,.00143*rad);
       c.beginPath();c.moveTo(x0,y);c.lineTo(x0+.56*reach,y-.375*reach);c.stroke();
       tint(x0,y,rad*.026,rad*.026,'145,204,255',k);
    }
 },
 finishing({scene,boughs,frost,snowDust,quality,cv,c,cam,ramp,rad,cx,cy,theta:t,flare,W,H,px,spread,point,shine,tint}){
   c.globalCompositeOperation='lighter';
   // Layers of powder collect on the upper side of each outward-facing spray.
   // By sampling along its bent axis they retain parallax as the camera moves.
   if(spread<.91)for(const branch of boughs){
      const {d,bearing,bend,y0,dy,v,salt}=branch;
      const length=.13+.152*(.5+.5*sin(salt*13.8)),start=.739+.095*cos(salt*49.6)-length*.35;
      const a0=bearing+bend*start*start;
      const [, ,depth,z]=point(d*start*cos(a0),y0,d*start*sin(a0));
      const fac=ramp(-.082,.031,z)*ramp(.91,.18,spread);
      const mass=(.13+.87*frost)*(.81+.19*sin(salt*113+.66*sin(t)));
      if(fac<.02)continue;
      const steps=quality<.8?5:11;
      for(let j=0;j<=steps;j++){
         const f=j/steps,o=start+length*f,a=bearing+bend*o*o;
         const yy=y0-dy*(.40*o+.60*o*o);
         const [x,y]=point(d*o*cos(a),yy,d*o*sin(a));
         const sz=rad*(.009+.009*v)*depth*(.72+.21*cos(salt*3+j*2.7)+.23*sin(j*1.14+salt));
         const amt=fac*mass*(.15+.85*sqrt(max(0,4*f*(1-f))));
         c.globalAlpha=amt*(steps===5?.48:.29);
         c.drawImage(snowDust,x-sz*1.21,y-sz,sz*2.42,sz*1.77);
         if(j%3===0)shine(x+sz*.45*sin(salt+j),y-sz*.19,sz*.94,0,amt*.69)
      }
   }
   // Ripples break the reflected image into tapered moving slices.
   const h0=cy+rad*.535;
   const tmp=this.reflection?.width===W&&this.reflection?.height===H?this.reflection:(this.reflection=cv(W,H));
   const b=tmp.getContext('2d');b.drawImage(scene,0,0);
   for(let i=3;i<H-h0;i+=3){
      const offset=px*(2+16*i/(H-h0))*sin(i*.513+t*3+sin(i*.145-t));
      const yy=h0-i*.91+px*2.7*sin(i*.21+t);
      const w=W-2*abs(offset)-4;
      c.globalAlpha=.314*ramp(0,rad*.045,i)*exp(-i/(rad*.21))*(.8+.2*sin(i*.15+t*2));
      c.drawImage(tmp,cx-w*.5,yy,w,3.4,cx-w*.5+offset,h0+i,w,3.3)
   }
   const star=point(0,1.015,0);
   for(let j=0;j<2;j++){
      const q=t*2+PI*j;
      const path=(a)=>[star[0]+cos(a)*rad*.208,star[1]+rad*(sin(a)*.026+.07*cos(a)*sin(t))];
      c.lineCap='round';
      for(let i=1;i<=29;i++){
        c.globalAlpha=.51*(1-i/30)**2;c.lineWidth=max(.38,px*(1-i/32)*1.41);
        c.strokeStyle='#c2faff';c.beginPath();c.moveTo(...path(q-i*.027));c.lineTo(...path(q-(i-1)*.027));c.stroke()
      }
      const [x,y]=path(q);shine(x,y,.036*rad,0,.94,1)
   }
   // Hairline companion to the moving particles, dimmed on the back of the tree.
   for(let j=0;j<2;j++){
     let last;
     c.strokeStyle=j?'#97c6ff':'#e0f6ff';c.lineWidth=(j?.65:1.05)*px;
     for(let i=0;i<=590;i++){
       let v=i/590,a=.83+T*(v*4.32+.028*sin(3*T*v)),r=.022+.383*v**1.04+j*.012;
       const y=.991-.946*v+.013*v*cos(a*3+v*5)+j*.008*cos(6*v);
       let cur=point(r*cos(a),y,r*sin(a),1);
       if(last){
         c.globalAlpha=(j?.29:.67)*(.53+.45*Math.tanh(cur[3]*18))*(1-spread);
         c.beginPath();c.moveTo(last[0],last[1]);c.lineTo(cur[0],cur[1]);c.stroke()
       }
       if(i%48===14)shine(cur[0],cur[1],rad*.021,4,.85*(1-spread),1);
       last=cur
     }
   }
 },
 jewel({c,shine,spread},x,y,r,alpha,z,o){
    if(z<-.037||spread>.63)return;
    c.save();c.globalAlpha=(.44+alpha*.53)*(1-spread);c.globalCompositeOperation='source-over';
    const gold=o.tone===3;
    let f=c.createRadialGradient(x-.32*r,y-.38*r,r*.03,x,y,r);
    for(const [p,col] of [[0,'#ffffff'],[.21,gold?'#fff5cd':'#ccedff'],[.55,gold?'#9b682e':'#547499'],[.85,gold?'#53301d':'#152b51'],[1,gold?'#ffcd77':'#aaddff']])f.addColorStop(p,col);
    c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,T);c.fill();c.restore();shine(x-r*.35,y-r*.48,r*3.1,4,alpha*.65,0)
 }
};
host.treeSpec=spec;
})(typeof module==='object'?module.exports:window);
