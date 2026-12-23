(() => {
  "use strict";
  const canvas = document.getElementById("form-canvas");
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const TAU = Math.PI * 2;
  const compact = matchMedia("(max-width: 650px)").matches;
  const rows = compact ? 96 : 144, cols = compact ? 24 : 36;
  const points = [], faces = [];
  for (let i = 0; i < rows; i++) {
    const t = i / rows * TAU;
    for (let j = 0; j < cols; j++) {
      const p = j / cols * TAU;
      const twist = t + .32 * Math.sin(3*t);
      const u = (.36 + .035*Math.sin(3*t)) * Math.cos(p);
      const v = .27 * Math.sin(p);
      const radial = u*Math.cos(twist)-v*Math.sin(twist);
      const z = u*Math.sin(twist)+v*Math.cos(twist);
      const r = 1.02 + .13*Math.cos(3*t+.5) + radial;
      points.push([r*Math.cos(t), r*Math.sin(t), z]);
    }
  }
  for (let i=0; i<rows; i++) for (let j=0; j<cols; j++) {
    faces.push([i*cols+j, ((i+1)%rows)*cols+j, ((i+1)%rows)*cols+(j+1)%cols, i*cols+(j+1)%cols]);
  }
  let width=0, height=0;
  const phase=0, px=0, py=0;
  const clamp = x => Math.max(0, Math.min(1, x));
  const bell = (x, center, spread) => Math.exp(-Math.pow((x-center)/spread, 2));
  function resize() {
    const nextWidth=canvas.clientWidth, nextHeight=canvas.clientHeight;
    if (width === nextWidth && height === nextHeight) return;
    width=nextWidth; height=nextHeight;
    const dpr=Math.min(devicePixelRatio||1, 1.6);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    draw();
  }
  function bubble(x,y,r) {
    const g=ctx.createRadialGradient(x-r*.4,y-r*.5,r*.05,x,y,r);
    g.addColorStop(0,"rgba(255,255,255,.95)");
    g.addColorStop(.27,"rgba(234,247,255,.28)");
    g.addColorStop(.72,"rgba(158,172,248,.22)");
    g.addColorStop(.9,"rgba(255,255,255,.8)");
    g.addColorStop(1,"rgba(119,139,224,.46)");
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill();
    ctx.fillStyle="rgba(255,255,255,.85)";
    ctx.beginPath(); ctx.ellipse(x-r*.36,y-r*.5,r*.25,r*.09,-.5,0,TAU); ctx.fill();
  }
  function draw() {
    if (!width || !height) return;
    ctx.clearRect(0,0,width,height);
    const centerX=width*.51, centerY=height*.47, scale=Math.min(width*.34,height*.34);
    ctx.save();
    ctx.translate(centerX,centerY);
    ctx.rotate(-.24);
    ctx.beginPath(); ctx.ellipse(0,0,scale*1.8,scale*.70,0,0,TAU);
    ctx.strokeStyle="rgba(255,255,255,.65)"; ctx.lineWidth=1.3; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0,0,scale*1.9,scale*.77,0,0,TAU);
    ctx.strokeStyle="rgba(111,130,213,.23)"; ctx.lineWidth=1; ctx.stroke();
    ctx.restore();
    const shadow=ctx.createRadialGradient(centerX,height*.85,1,centerX,height*.85,scale*1.2);
    shadow.addColorStop(0,"rgba(92,98,188,.18)"); shadow.addColorStop(1,"rgba(92,98,188,0)");
    ctx.save(); ctx.translate(centerX,height*.85); ctx.scale(1,.18); ctx.translate(-centerX,-height*.85);
    ctx.fillStyle=shadow; ctx.fillRect(centerX-scale*1.3,height*.85-scale*1.3,scale*2.6,scale*2.6); ctx.restore();
    const ax=.72+.09*Math.sin(phase*.7)+py*.16;
    const ay=-.27+.08*Math.cos(phase*.6)+px*.18;
    const az=-.40+.09*Math.sin(phase*.5);
    const sx=Math.sin(ax), cx=Math.cos(ax), sy=Math.sin(ay), cy=Math.cos(ay), sz=Math.sin(az), cz=Math.cos(az);
    const projected=points.map(([x,y,z])=>{
      const y1=y*cx-z*sx, z1=y*sx+z*cx;
      const x2=x*cy+z1*sy, z2=-x*sy+z1*cy;
      const x3=x2*cz-y1*sz, y3=x2*sz+y1*cz, p=4.8/(4.8-z2);
      return [centerX+x3*scale*p,centerY+y3*scale*p,z2,x3,y3];
    });
    const ordered=faces.map(f=>[f,(projected[f[0]][2]+projected[f[1]][2]+projected[f[2]][2]+projected[f[3]][2])*.25]);
    ordered.sort((a,b)=>a[1]-b[1]);
    for (const [f] of ordered) {
      const a=projected[f[0]], b=projected[f[1]], c=projected[f[2]], d=projected[f[3]];
      const ux=b[3]-a[3], uy=b[4]-a[4], uz=b[2]-a[2];
      const vx=d[3]-a[3], vy=d[4]-a[4], vz=d[2]-a[2];
      let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
      const length=Math.hypot(nx,ny,nz)||1;
      nx/=length; ny/=length; nz/=length;
      const fresnel=Math.pow(1-Math.abs(nz),2.3);
      const reflectionY=2*nz*ny, reflectionX=2*nz*nx;
      const strip=bell(reflectionY+reflectionX*.24,-.48,.095);
      const strip2=bell(reflectionY-reflectionX*.16,.52,.16);
      const shine=clamp(strip*.95+strip2*.65+fresnel*.7);
      const blue=clamp((reflectionY+.9)*.55);
      const pink=bell(reflectionX,.64,.56)*.65;
      const rimShade=bell(fresnel,.58,.19)*.32 + bell(reflectionY+reflectionX*.24,-.65,.07)*.17;
      const r=clamp(((.45+.20*blue+.26*pink)*(1-shine)+shine)*(1-rimShade));
      const g=clamp(((.55+.27*blue-.12*pink)*(1-shine)+shine)*(1-rimShade*.78));
      const bcol=clamp(((.88+.10*blue)*(1-shine)+shine)*(1-rimShade*.35));
      const alpha=.42+.42*fresnel+.27*shine;
      const color=`rgba(${Math.round(r*255)},${Math.round(g*255)},${Math.round(bcol*255)},${Math.min(.98,alpha)})`;
      ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(c[0],c[1]); ctx.lineTo(d[0],d[1]); ctx.closePath();
      ctx.fillStyle=color; ctx.fill();
      ctx.strokeStyle=color; ctx.lineWidth=.65; ctx.stroke();
    }
    bubble(width*.84,height*.22,Math.max(4,scale*.075));
    bubble(width*.18,height*.75,Math.max(3,scale*.045));
    bubble(width*.89,height*.65,Math.max(3,scale*.035));
  }
  const hero=canvas.closest(".hero");
  let pointerFrame=0, nextX=0, nextY=0;
  function updateParallax() {
    pointerFrame=0;
    canvas.style.setProperty("--parallax-x", nextX+"px");
    canvas.style.setProperty("--parallax-y", nextY+"px");
  }
  hero.addEventListener("pointermove",event=>{
    if (reduced.matches || event.pointerType !== "mouse") return;
    const rect=hero.getBoundingClientRect();
    nextX=((event.clientX-rect.left)/rect.width-.5)*10;
    nextY=((event.clientY-rect.top)/rect.height-.5)*8;
    if (!pointerFrame) pointerFrame=requestAnimationFrame(updateParallax);
  });
  hero.addEventListener("pointerleave",()=>{
    nextX=0; nextY=0;
    if (!pointerFrame) pointerFrame=requestAnimationFrame(updateParallax);
  });
  new ResizeObserver(resize).observe(canvas);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry])=>hero.classList.toggle("is-offscreen", !entry.isIntersecting)).observe(hero);
  }
  resize();
})();

