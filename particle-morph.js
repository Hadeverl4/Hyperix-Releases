"use strict";(function(){"use strict";const oe=document.getElementById("webgl-canvas");if(!oe)return;const ke=document.getElementById("top");if(ke&&window.scrollY<40){const c=["scroll","wheel","touchstart","keydown"];let se=!1;const R=()=>{se||(se=!0,c.forEach(j=>window.removeEventListener(j,P)),De())},P=j=>{(j.type!=="scroll"||window.scrollY>40)&&R()};c.forEach(j=>window.addEventListener(j,P,{passive:!0})),window.setTimeout(()=>"requestIdleCallback"in window?window.requestIdleCallback(R,{timeout:800}):R(),2400)}else De();function De(){const c=window.THREE,se=(()=>{try{const e=document.createElement("canvas");return!!(e.getContext("webgl")||e.getContext("experimental-webgl"))}catch{return!1}})();if(!c||!se){oe.style.display="none",document.documentElement.classList.add("hx-static-grid");return}const R=window.matchMedia("(prefers-reduced-motion: reduce)").matches,P=window.innerWidth<768,Ne={drift:3}[document.documentElement.dataset.hxParticles],I=Ne!==void 0,H=I?P?1600:3200:P?7e3:(navigator.hardwareConcurrency||8)<=4?11e3:18e3,q=7,J=Math.min(window.devicePixelRatio||1,1.75),Ce=Math.max(4,Math.round((P?5:6)*J)),Z=Ce*3,vt=["features","content-sources","content-policy","p2p-preview","changelog","contributors"].map(e=>document.getElementById(e)),l=(()=>{let e=49734321;return()=>(e=e*1664525+1013904223>>>0)/4294967296})(),b=e=>new c.Color(e),E=(e,o,n)=>e.clone().lerp(o,n);function xt(e,o){const a=Array.from({length:9},()=>{const d=l()*2-1,u=l()*Math.PI*2,f=Math.sqrt(1-d*d);return new c.Vector3(f*Math.cos(u),d,f*Math.sin(u))}),t=[];for(let d=0;d<a.length;d++)t.push([d,(d+1+Math.floor(l()*3))%a.length]);const r=b("#0f766e"),s=b("#38bdf8"),h=b("#4ade80"),p=b("#ecfdf5"),i=new c.Vector3;for(let d=0;d<H;d++){const u=l();let f;if(u<.62){const x=d+.5,y=Math.acos(1-2*(x/H)),g=Math.PI*(1+Math.sqrt(5))*x;i.set(Math.sin(y)*Math.cos(g),Math.cos(y),Math.sin(y)*Math.sin(g)).multiplyScalar(4.6),f=E(r,s,l()*.55)}else if(u<.93){const[x,y]=t[Math.floor(l()*t.length)],g=l();i.copy(a[x]).lerp(a[y],g).normalize().multiplyScalar(4.6*(1+.32*Math.sin(Math.PI*g))),f=E(h,p,l()*.35)}else{const x=a[Math.floor(l()*a.length)];i.copy(x).multiplyScalar(4.6).add(new c.Vector3(l()-.5,l()-.5,l()-.5).multiplyScalar(.35)),f=p}e.set([i.x,i.y,i.z],d*3),o.set([f.r,f.g,f.b],d*3)}}function gt(e,o){const r=["#5b8f2a","#6fa83a","#4c7d24","#7fbf43","#5f9a30"].map(b),s=["#7a5230","#8d613a","#6a4527","#9b6e45","#5c3c22"].map(b),h=(u,f,x)=>{const y=Math.sin(u*91.7+f*12.9898+x*78.233)*43758.5453;return y-Math.floor(y)},p=.42,i=Math.cos(p),d=Math.sin(p);for(let u=0;u<H;u++){const f=Math.floor(l()*6),x=Math.floor(l()*16),y=Math.floor(l()*16),g=(x+.22+l()*.56)*.325-2.6,S=(y+.22+l()*.56)*.325-2.6;let A,z,L;f===0?(A=g,z=2.6,L=S):f===1?(A=g,z=-2.6,L=S):f===2?(A=g,z=-S,L=2.6):f===3?(A=-g,z=-S,L=-2.6):f===4?(A=2.6,z=-S,L=g):(A=-2.6,z=-S,L=-g);const D=h(f,x,y);let C;if(f===0)C=r[Math.floor(D*r.length)];else if(f===1)C=s[Math.floor(D*s.length)];else{const be=2+(h(f+7,x,0)>.55?1:0)+(h(f+3,x,1)>.82?1:0);C=y<be?r[Math.floor(D*r.length)]:s[Math.floor(D*s.length)]}const Me=z*i-L*d,ye=z*d+L*i;e.set([A,Me,ye],u*3);const te=[1.9,.9,1.5,1.15,1.3,1.05][f];o.set([C.r*te,C.g*te,C.b*te],u*3)}}function Mt(e,o){const n=b("#c4b5fd"),a=b("#6366f1"),t=b("#1e1b4b"),r=1.12,s=Math.cos(r),h=Math.sin(r);for(let p=0;p<H;p++){const i=Math.pow(l(),.7)*13.5,u=Math.floor(l()*3)*(Math.PI*2/3)+i*.42+(l()-.5)*(.9-i*.03),f=Math.cos(u)*i,x=Math.sin(u)*i,y=(l()-.5)*(1.1-i*.06),g=i<2.2?E(n,a,i/2.2):E(a,t,Math.min(1,(i-2.2)/11));e.set([f,y*s-x*h,y*h+x*s],p*3),o.set([g.r,g.g,g.b],p*3)}}const O=5,Re=10,re=8;function yt(e,o){const n=b("#7c5cff"),a=b("#22d3ee"),t=b("#ffffff");for(let r=0;r<H;r++){const s=l(),h=l()*2-1;let p,i,d,u;s<.5?(d=0,p=l(),i=l()<.5?-1:1,u=E(i<0?n:a,t,l()*.25)):s<.74?(d=1,i=l()*2-1,p=(Math.floor(l()*O)*Re+1+Math.floor(l()*(Re-1)))/(O*Re),u=E(i<0?n:a,t,.12).multiplyScalar(.62)):(d=2,p=Math.floor(l()*O)/O,i=l()<.3?(l()<.5?-1:1)*(.88+l()*.14):l()*2-1,u=E(i<0?n:a,t,Math.abs(i)>.87?.9:.28)),e.set([p,i,d*4+h*.99],r*3),o.set([u.r,u.g,u.b],r*3)}}function bt(e,o){const n=b("#6d5bd0"),a=b("#38bdf8"),t=I?.16:.035;for(let r=0;r<H;r++){const s=l()<t?E(n,a,l()).multiplyScalar(.45+l()*.55):b("#000000");e.set([(l()-.5)*36,(l()-.5)*20,(l()-.5)*8],r*3),o.set([s.r,s.g,s.b],r*3)}}function St(e,o){const n=b("#db2777"),a=b("#f9a8d4"),t=b("#a78bfa"),r=b("#ffffff");for(let s=0;s<H;s++){const h=l()*Math.PI*2,p=l()<.34,i=p?.97+l()*.05:Math.sqrt(l())*.96,d=16*Math.pow(Math.sin(h),3),u=13*Math.cos(h)-5*Math.cos(2*h)-2*Math.cos(3*h)-Math.cos(4*h),f=Math.sqrt(Math.max(0,1-i*i))*1.05+.08,x=p?(l()-.5)*.25:(l()<.5?-1:1)*f*(.85+l()*.15),y=d*i*.25,g=(u*i+2.5)*.25,S=l()<.04?r:E(E(n,a,(g+3.6)/7.2),t,Math.max(0,y/4)*.55);e.set([y,g,x],s*3),o.set([S.r,S.g,S.b],s*3)}}function Ht(e,o){const n=b("#7c3aed"),a=b("#c4b5fd");for(let t=0;t<H;t++){const r=l()*2-1,s=l()*Math.PI*2,h=Math.sqrt(1-r*r)*3.6,p=E(n,a,l());e.set([h*Math.cos(s),r*3.6,h*Math.sin(s)],t*3),o.set([p.r,p.g,p.b],t*3)}}function kt(e,o,n){const t=document.createElement("canvas");t.width=t.height=220;const r=t.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0,220,220);const s=r.getImageData(0,0,220,220).data,h=[];for(let i=0;i<220;i++)for(let d=0;d<220;d++)s[(i*220+d)*4+3]>120&&h.push(d,i);if(h.length<200)return!1;const p=8.2;for(let i=0;i<H;i++){const d=Math.floor(l()*(h.length/2))*2,u=h[d]+l(),f=h[d+1]+l(),x=(Math.floor(f)*220+Math.floor(u))*4;e.set([(u/220-.5)*p,-(f/220-.5)*p,(l()-.5)*.9],i*3),o.set([s[x]/255*.75,s[x+1]/255*.75,s[x+2]/255*.75],i*3)}return!0}const W=new c.BufferGeometry,T=[],B=[];for(let e=0;e<q;e++)T.push(new Float32Array(H*3)),B.push(new Float32Array(H*3));Mt(T[0],B[0]),Ht(T[1],B[1]),gt(T[2],B[2]),bt(T[3],B[3]),xt(T[4],B[4]),yt(T[5],B[5]),St(T[6],B[6]);const Ve=new Float32Array(H);for(let e=0;e<H;e++)Ve[e]=l();const Ae=e=>Math.round(Math.min(1,Math.max(0,e/2))*127),Pe=[new Float32Array(H*4),new Float32Array(H*4)],Ct=[.55,.42,.95,1,.42,1,1],Ye=()=>{for(let e=0;e<q;e++){const o=Pe[e>>2],n=B[e],a=Ct[e];for(let t=0;t<H;t++)o[t*4+(e&3)]=Ae(n[t*3]*a)*16384+Ae(n[t*3+1]*a)*128+Ae(n[t*3+2]*a)}};Ye(),W.setAttribute("position",new c.BufferAttribute(T[0],3));for(let e=1;e<q;e++)W.setAttribute("aS"+e,new c.BufferAttribute(T[e],3));W.setAttribute("aCA",new c.BufferAttribute(Pe[0],4)),W.setAttribute("aCB",new c.BufferAttribute(Pe[1],4)),W.setAttribute("aRand",new c.BufferAttribute(Ve,1)),W.boundingSphere=new c.Sphere(new c.Vector3,40);const ce=new Image;ce.decoding="async",ce.onload=()=>{try{kt(T[1],B[1],ce)&&(Ye(),W.attributes.aS1.needsUpdate=!0,W.attributes.aCA.needsUpdate=!0)}catch(e){console.warn("Hyperix particle logo sampling failed",e)}},ce.src="./assets/hyperix-artwork-main.png";const m={uTime:{value:0},uMorph:{value:0},uReveal:{value:R?1:0},uScatter:{value:0},uSub:{value:Ce},uRes:{value:new c.Vector2(1,1)},uQuiet:{value:null},uOpacity:{value:P?.6:.85},uPointer:{value:new c.Vector3(999,999,0)},uPointerStrength:{value:0},uOffset:{value:Array.from({length:q},()=>new c.Vector3)},uScale:{value:new Array(q).fill(1)},uHelixFocus:{value:new c.Vector2},uHelixPull:{value:new c.Vector2},uHelixCoil:{value:new c.Vector4(0,0,1,5)},uHelixLane:{value:new c.Vector4(0,1,0,0)},uHelixBase:{value:0},uHelixKnots:{value:new Array(re).fill(0)},uHelixCell:{value:.1},uSpin:{value:[.035,0,.22,.02,.16,.2,0]}},Rt=`
    uniform float uTime, uMorph, uReveal, uScatter, uSub, uPointerStrength;
    uniform vec2 uRes;
    uniform vec3 uPointer;
    uniform vec3 uOffset[${q}];
    uniform float uScale[${q}];
    uniform float uSpin[${q}];
    attribute vec3 aS1; attribute vec3 aS2; attribute vec3 aS3; attribute vec3 aS4; attribute vec3 aS5; attribute vec3 aS6;
    attribute vec4 aCA; attribute vec4 aCB;
    attribute float aRand;
    varying vec3 vColor;
    varying float vAlpha;
    varying float vRand;

    vec3 place(vec3 p, int k) {
      float a = 0.0; float s = 1.0; vec3 o = vec3(0.0);
      if (k == 0) { a = uSpin[0]; s = uScale[0]; o = uOffset[0]; }
      else if (k == 1) { a = uSpin[1]; s = uScale[1]; o = uOffset[1]; }
      else if (k == 2) { a = uSpin[2]; s = uScale[2]; o = uOffset[2]; }
      else if (k == 3) { a = uSpin[3]; s = uScale[3]; o = uOffset[3]; p.y = mod(p.y + 10.0 + uTime * (0.12 + aRand * 0.4), 20.0) - 10.0; }
      else if (k == 4) { a = uSpin[4]; s = uScale[4]; o = uOffset[4]; }
      else if (k == 5) { a = uSpin[5]; s = uScale[5]; o = uOffset[5]; }
      else {
        // The heart beats: two quick pulses per cycle.
        a = uSpin[6]; o = uOffset[6];
        s = uScale[6] * (1.0 + 0.045 * pow(abs(sin(uTime * 1.9)), 12.0));
      }
      float r = uTime * a;
      float c = cos(r), sn = sin(r);
      p *= s;
      return vec3(p.x * c + p.z * sn, p.y, -p.x * sn + p.z * c) + o;
    }
    uniform vec2 uHelixFocus, uHelixPull;
    uniform vec4 uHelixCoil, uHelixLane;
    uniform float uHelixBase, uHelixCell;
    uniform float uHelixKnots[${re}];
    // w: brightness. updateHelix repeats this math for the ends of the lines.
    vec4 helix(vec3 h) {
      float kind = floor((h.z + 2.0) / 4.0), thick = h.z - kind * 4.0;
      float u = uHelixFocus.x + mod(h.x * ${O}.0 - uHelixFocus.x + ${O/2}, ${O}.0) - ${O/2};
      float d = u - uHelixFocus.x, e = u - uHelixFocus.y;
      float lens = exp(-e * e * 5.0) * uHelixPull.y;
      float k = clamp(u + e * 0.5 * exp(-e * e * 6.0) * uHelixPull.y - uHelixBase, 0.0, ${re-1}.0 - 0.001);
      int i = int(floor(k));
      float y = mix(uHelixCoil.y - d / ${O}.0 * uHelixCoil.w, mix(uHelixKnots[i], uHelixKnots[i + 1], fract(k)), uHelixPull.x);
      float a = mix(d * ${P?"2.5":"4.3"}, e * 3.14159265, uHelixPull.x) + uHelixLane.z;
      float r = mix(uHelixCoil.z, uHelixLane.y * (0.4 + 0.22 * uHelixPull.y + 0.38 * lens), uHelixPull.x);
      float body = uHelixCell * ${P?"0.55":"1.0"} * (kind < 0.5 ? 1.1 + 1.5 * lens : kind < 1.5 ? 0.3 + 0.9 * lens : 1.0 + 2.2 * lens);
      if (kind > 1.5 && abs(h.y) > 0.87) body *= 1.9;
      float x = cos(a) * r * h.y, z = sin(a) * r * h.y;
      if (kind < 0.5) { x += thick * body; y += (aRand * 2.0 - 1.0) * body; } else y += thick * body;
      y += z * 0.16;
      float ends = smoothstep(-0.5, -0.2, u) * (1.0 - smoothstep(uHelixLane.w + 0.2, uHelixLane.w + 0.5, u));
      float glow = mix(1.0, (kind > 1.5 ? 0.75 : 0.5) + 0.75 * lens, uHelixPull.y) * mix(1.0, ends, uHelixPull.x);
      return vec4(mix(uHelixCoil.x, uHelixLane.x, uHelixPull.x) + x, y, z, glow);
    }
    vec3 unpack(float v) {
      float r = floor((v + 0.5) / 16384.0);
      float rest = v - r * 16384.0;
      float g = floor((rest + 0.5) / 128.0);
      return vec3(r, g, rest - g * 128.0) * (2.0 / 127.0);
    }
    float stage(float k) {
      float t = clamp((uMorph - (k - 1.0)) * 1.5 - aRand * 0.5, 0.0, 1.0);
      return t * t * (3.0 - 2.0 * t);
    }
    void main() {
      vec3 p = place(position, 0); vec3 col = unpack(aCA.x); float swirl = 0.0; float w;
      w = stage(1.0); p = mix(p, place(aS1, 1), w); col = mix(col, unpack(aCA.y), w); swirl += w * (1.0 - w);
      w = stage(2.0); p = mix(p, place(aS2, 2), w); col = mix(col, unpack(aCA.z), w); swirl += w * (1.0 - w);
      w = stage(3.0); p = mix(p, place(aS3, 3), w); col = mix(col, unpack(aCA.w), w); swirl += w * (1.0 - w);
      w = stage(4.0); p = mix(p, place(aS4, 4), w); col = mix(col, unpack(aCB.x), w); swirl += w * (1.0 - w);
      w = stage(5.0); if (w > 0.0) { vec4 h = helix(aS5); p = mix(p, h.xyz, w); col = mix(col, unpack(aCB.y) * h.w, w); } swirl += w * (1.0 - w);
      w = stage(6.0); p = mix(p, place(aS6, 6), w); col = mix(col, unpack(aCB.z), w); swirl += w * (1.0 - w);

      vec3 dir = normalize(vec3(sin(aRand * 91.7), cos(aRand * 47.3), sin(aRand * 13.1 + 1.0)) + 0.0001);
      // Particles swirl through space between two shapes, then settle.
      p += vec3(sin(aRand * 40.0 + uTime * 1.3), cos(aRand * 23.0 + uTime * 1.1), sin(aRand * 57.0 + uTime * 0.9)) * swirl * 7.0;
      p += vec3(sin(uTime * 0.8 + aRand * 30.0), cos(uTime * 0.7 + aRand * 17.0), sin(uTime * 0.6 + aRand * 11.0)) * 0.05;
      p += dir * uScatter * (0.6 + aRand);
      float reveal = clamp(uReveal * 1.35 - aRand * 0.35, 0.0, 1.0);
      reveal = 1.0 - pow(1.0 - reveal, 3.0);
      p = mix(dir * (16.0 + aRand * 12.0), p, reveal);

      vec4 world = modelMatrix * vec4(p, 1.0);
      vec2 d = world.xy - uPointer.xy;
      float force = exp(-dot(d, d) / 1.7) * uPointerStrength;
      world.xy += normalize(d + 0.0001) * force * 1.25;
      world.z += force * 0.9;

      vec4 view = viewMatrix * world;
      vec4 clip = projectionMatrix * view;
      // Pixels in flight move freely; as they settle they lock onto the lattice.
      vec2 px = (clip.xy / clip.w * vec2(0.5, -0.5) + 0.5) * uRes;
      vec2 cell = (floor(px / uSub) + 0.5) * uSub;
      float locked = (1.0 - smoothstep(0.04, 0.3, swirl)) * smoothstep(0.75, 1.0, reveal) * (1.0 - smoothstep(0.2, 0.9, uScatter));
      px = mix(px, cell, locked);
      gl_Position = vec4((px / uRes - 0.5) * vec2(2.0, -2.0) * clip.w, clip.z, clip.w);
      gl_PointSize = max(2.0, floor(uSub * (aRand > 0.82 ? 0.84 : 0.6)));
      // Nearer pixels are brighter, so flat squares still show volume.
      float depth = clamp(1.0 + world.z * 0.075, 0.35, 1.45);
      vColor = col * depth + col * force * 0.8;
      vRand = fract(aRand * 173.0);
      vAlpha = (0.7 + 0.3 * step(0.35, fract(uTime * 0.35 + aRand * 61.0))) * reveal;
    }`,At=`
    uniform float uOpacity;
    uniform vec2 uRes;
    uniform sampler2D uQuiet;
    varying vec3 vColor;
    varying float vAlpha;
    varying float vRand;
    void main() {
      float quiet = texture2D(uQuiet, vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes).r;
      // Near text the cloud thins out pixel by pixel, so no edge can form.
      float thin = 1.0 - smoothstep(vRand, vRand + 0.25, quiet * 1.05);
      float a = vAlpha * uOpacity * mix(0.16, 1.0, thin) * (1.0 - quiet * 0.35);
      gl_FragColor = vec4(min(vColor, 1.0) * a, a * min(1.0, max(max(vColor.r, vColor.g), vColor.b)));
    }`,Pt=new c.ShaderMaterial({uniforms:m,vertexShader:Rt,fragmentShader:At,transparent:!0,depthTest:!1,depthWrite:!1,blending:c.CustomBlending,blendEquation:c.MaxEquation,blendSrc:c.OneFactor,blendDst:c.OneFactor}),ee=new c.Points(W,Pt);ee.frustumCulled=!1;const Ee=new c.Scene,k=new c.PerspectiveCamera(50,window.innerWidth/window.innerHeight,.1,120);k.position.set(0,0,18);const ae=new c.WebGLRenderer({canvas:oe,alpha:!0,antialias:!1,powerPreference:"high-performance"});ae.setPixelRatio(J),ae.setSize(window.innerWidth,window.innerHeight),Ee.add(ee);const ue=[["#4f46e5","#a78bfa",1],["#7c3aed","#22d3ee",1],["#059669","#38bdf8",.95],I?["#6d28d9","#38bdf8",.6]:["#4338ca","#818cf8",.45],["#0d9488","#4ade80",.95],["#d97706","#6366f1",.9],["#db2777","#a78bfa",.85]].map(([e,o,n])=>({a:b(e),b:b(o),k:n}));let ne=null,_=null,Te="",U=null,ze=null,N=null,V=0,he=0;const F={uTime:m.uTime,uTravel:{value:0},uPulse:{value:-100},uIntensity:{value:1},uFade:{value:I?1:0},uPitch:{value:Z},uRes:m.uRes,uCells:{value:new c.Vector2(1,1)},uHeat:{value:null},uQuiet:m.uQuiet,uColA:{value:ue[0].a.clone()},uColB:{value:ue[0].b.clone()}},Et=new c.ShaderMaterial({uniforms:F,depthTest:!1,depthWrite:!1,blending:c.NoBlending,vertexShader:`
      void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      uniform float uTime, uTravel, uPulse, uIntensity, uFade, uPitch;
      uniform vec2 uRes, uCells;
      uniform vec3 uColA, uColB;
      uniform sampler2D uHeat, uQuiet;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
        vec2 uv = px / uRes;
        float shade = smoothstep(0.35, 0.9, length((uv - 0.5) * vec2(1.0, 1.15))) * 0.55 * uFade;
        vec2 cell = floor(px / uPitch);
        vec2 local = abs(px - (cell + 0.5) * uPitch);
        float reach = max(local.x, local.y);
        vec3 col = vec3(0.0);
        // Most of the screen is the gap between dots: skip the light field there.
        if (reach < uPitch * 0.36) {
          float t = uTime;
          float quiet = texture2D(uQuiet, (cell + 0.5) / uCells).r;
          vec2 q = cell * 0.075 + vec2(0.0, uTravel * 0.55);
          // Slow light drifting across the wall, in steps like a real matrix. Text raises
          // the threshold: patches of light shrink along their own outline, never in a box.
          float n = noise(q + vec2(t * 0.05, -t * 0.035));
          n = n * 0.66 + noise(q * 2.1 + vec2(-t * 0.07, t * 0.04) + 9.0) * 0.34;
          float field = floor(smoothstep(0.44 + quiet * 0.3, 0.82 + quiet * 0.3, n) * 5.0 + hash(cell) * 0.6) / 5.0;
          // A few dots blink on their own.
          float r = hash(cell + 3.7);
          float blink = step(0.985, r) * smoothstep(0.2, 1.0, sin(t * (0.6 + r * 0.5) + r * 400.0));
          // A new section sends one scan line up the wall.
          float age = t - uPulse;
          float front = 1.15 - age * 0.95;
          float scan = step(0.0, age) * exp(-pow((cell.y / uCells.y - front) * 9.0, 2.0)) * (0.45 + 0.55 * hash(cell + 11.0));
          float heat = texture2D(uHeat, (cell + 0.5) / uCells).r * (1.0 - quiet * 0.5);
          float ambient = field * 0.5 + blink * 0.55 + scan * 0.6;
          float level = clamp(ambient * uIntensity * (1.0 - quiet * 0.45) + heat, 0.0, 1.0);
          float dotSize = floor(uPitch * (0.055 + level * 0.19) + 0.5);
          float inside = step(reach, dotSize);
          vec3 tint = mix(uColA, uColB, clamp(n * 1.3 - 0.2 + heat * 0.5, 0.0, 1.0));
          col = (vec3(0.145, 0.15, 0.19) + tint * level * 0.62 + tint * 0.35 * heat + vec3(0.06) * heat) * inside * uFade;
        }
        // Premultiplied output: light adds over the page, the vignette darkens it.
        float alpha = clamp(max(max(col.r, col.g), col.b) + shade, 0.0, 1.0);
        gl_FragColor = vec4(min(col, vec3(alpha)), alpha);
      }`}),Le=new c.Mesh(new c.PlaneGeometry(2,2),Et);Le.frustumCulled=!1,Le.renderOrder=-1,Ee.add(Le);const Tt=[[0,0,1.15],[0,-1.2,1.5],[8.1,4.2,.54],[0,0,1.2],[0,-.4,1.12],[-8.4,-4.4,.55],[-8,-2,.7]],zt=[[0,0,.8],[0,.2,.7],[0,.6,.6],[0,0,.9],[0,.4,.66],[0,0,.62],[0,.4,.6]],Lt=[{shape:6,name:"credits",box:[8.4,7.6]}].map(e=>({...e,els:Array.from(document.querySelectorAll(`[data-hx-shape-slot="${e.name}"]`))})).filter(e=>e.els.length),fe=Math.tan(c.MathUtils.degToRad(25))*18;function Bt(){const e=window.innerWidth,o=window.innerHeight,n=fe*k.aspect;Lt.forEach(a=>{const t=a.els.map(h=>h.getBoundingClientRect()).find(h=>h.width>0&&h.height>0);if(!t)return;const r=t.width/e*2*n,s=t.height/o*2*fe;m.uOffset.value[a.shape].set(((t.left+t.width/2)/e*2-1)*n,(1-(t.top+t.height/2)/o*2)*fe,0),m.uScale.value[a.shape]=Math.min(r/a.box[0],s/a.box[1])*.92})}const Be=document.querySelector("#changelog .timeline-stream"),v=Be&&{stream:Be,coil:document.querySelector(".hx-dna-coil"),lane:Be.querySelector(".hx-dna-lane"),svg:document.createElementNS("http://www.w3.org/2000/svg","svg"),lines:new Map,turn:0,point:new c.Vector3};v&&(v.svg.setAttribute("class","hx-dna-lines"),v.svg.setAttribute("aria-hidden","true"),v.lane.after(v.svg));const de=e=>{const o=Math.min(1,Math.max(0,e));return o*o*(3-2*o)};function Ft(e){let o=v.lines.get(e);if(!o){const n=a=>document.createElementNS("http://www.w3.org/2000/svg",a);o={group:n("g"),path:n("path"),end:n("rect")},o.path.setAttribute("pathLength","1"),o.end.setAttribute("width","8"),o.end.setAttribute("height","8"),o.group.append(o.path,o.end),v.svg.append(o.group),v.lines.set(e,o)}return o}function It(e){if(!v||X<4||X>6)return;const o=window.innerWidth,n=window.innerHeight,a=2*fe/n,t=w=>(w-o/2)*a,r=w=>(n/2-w)*a,s=v.stream.getBoundingClientRect(),h=v.lane.getBoundingClientRect(),p=v.coil.getBoundingClientRect(),i=h.width>120,d=i?36:0,u=[];if(v.stream.querySelectorAll(".release-entry:not(.is-hidden)").forEach(w=>{const $=w.querySelector(".release-tag-badge").getBoundingClientRect();u.push({entry:w,left:w.getBoundingClientRect().left,label:$.top+$.height/2,knot:$.top+$.height/2+d})}),!u.length)return;const f=u.length-1,x=n*.45,y=w=>w<0?u[0].knot+w*x:w>f?u[f].knot+(w-f)*x:u[w].knot,g=n*.44;let S=0;for(;S<f&&u[S+1].knot<=g;)S++;const A=S===f?f:Math.min(f,Math.max(0,S+(g-u[S].knot)/(u[S+1].knot-u[S].knot))),z=Math.floor(A)+de((A%1-.2)/.6),L=(n*.74-s.top)/(n*.42),D=de(L/.65),C=de((L-.5)/.5);R||(v.turn=(v.turn+e*.35*(1-D))%(Math.PI*2));const Me=v.turn+(Math.round(v.turn/Math.PI)*Math.PI-v.turn)*D,ye=Math.floor(A)-3,te=h.width*(i?.36:.5)*a,be=t(h.left+h.width*(i?.44:.5));m.uHelixFocus.value.set(A,z),m.uHelixPull.value.set(D,C),m.uHelixCoil.value.set(t(p.left+p.width/2),r(p.top+p.height/2),Math.min(p.width*.3,p.height*(P?.34:.22))*a,p.height*.92*a),m.uHelixLane.value.set(be,te,Me,f),m.uHelixBase.value=ye,m.uHelixCell.value=Ce/J*a;const $t=m.uHelixKnots.value;for(let w=0;w<re;w++)$t[w]=r(y(ye+w));v.frame=()=>{ee.updateMatrixWorld(),u.forEach((w,$)=>{const Q=Ft(w.entry),K=$-z,ft=C>.4&&Math.abs(K)<.5;C>.1&&w.label<n*.82&&w.entry.classList.add("is-revealed");const _e=(!w.entry.classList.contains("scroll-reveal")||w.entry.classList.contains("is-revealed"))&&C>.25&&w.knot>n*.06&&w.knot<n*.94;if(Q.group.classList.toggle("is-on",_e),Q.group.classList.toggle("is-focus",ft),w.entry.classList.toggle("is-focus",ft),!_e&&!Q.drawn)return;Q.drawn=_e;const Dt=Math.exp(-K*K*5)*C,Ue=K*Math.PI+Me,Nt=Math.cos(Ue)<0?-1:1,dt=$+K*.5*Math.exp(-K*K*6)*C,Se=Math.floor(dt),pt=te*(.62+.38*Dt),mt=Math.sin(Ue)*pt*Nt,Vt=r(y(Se)+(y(Se+1)-y(Se))*(dt-Se))+mt*.16;v.point.set(be+Math.abs(Math.cos(Ue))*pt,Vt,mt).applyMatrix4(ee.matrixWorld).project(k);const Xe=Math.round((v.point.x+1)/2*o-s.left)+6,$e=Math.round((1-v.point.y)/2*n-s.top),He=Math.round(w.left-s.left),wt=Math.round(w.label-s.top),Yt=Math.min(Math.abs($e-wt),Math.max(0,He-Xe-16));Q.path.setAttribute("d",`M${Xe} ${$e}H${He-10-Yt}L${He-10} ${wt}H${He}`),Q.end.setAttribute("x",Xe-4),Q.end.setAttribute("y",$e-4)}),v.lines.forEach((w,$)=>{$.classList.contains("is-hidden")&&w.group.classList.remove("is-on")})}}function qt(){const e=Math.ceil(m.uRes.value.x/Z),o=Math.ceil(m.uRes.value.y/Z);e===V&&o===he||(V=e,he=o,U=new Float32Array(e*o),ze=new Uint8Array(e*o),N&&N.dispose(),N=new c.DataTexture(ze,e,o,c.LuminanceFormat,c.UnsignedByteType),N.unpackAlignment=1,N.needsUpdate=!0,F.uHeat.value=N,F.uCells.value.set(e,o),ne=new Uint8Array(e*o),_&&_.dispose(),_=new c.DataTexture(ne,e,o,c.LuminanceFormat,c.UnsignedByteType),_.unpackAlignment=1,_.minFilter=_.magFilter=c.LinearFilter,_.needsUpdate=!0,m.uQuiet.value=_,Te="")}function Ge(){const e=window.innerWidth/window.innerHeight;k.aspect=e,k.updateProjectionMatrix(),ae.setSize(window.innerWidth,window.innerHeight),ae.getDrawingBufferSize(m.uRes.value),qt();const o=Math.tan(c.MathUtils.degToRad(25))*18*e;(e<1?zt:Tt).forEach(([a,t,r],s)=>{const h=Math.max(0,o-4.3*r);m.uOffset.value[s].set(Math.min(a,h),t,0),m.uScale.value[s]=r})}Ge();const Fe=new c.Vector2(9,9);let pe=0,me=0,we=0;const M={x:0,y:0,fromX:0,fromY:0,on:!1},Y=[],Qe=e=>[e.clientX*J/Z,e.clientY*J/Z];window.addEventListener("pointermove",e=>{e.pointerType!=="touch"&&(me=e.clientX/window.innerWidth*2-1,we=-(e.clientY/window.innerHeight)*2+1,Fe.set(me,we),pe=1,[M.x,M.y]=Qe(e),M.on||(M.fromX=M.x,M.fromY=M.y,M.on=!0))},{passive:!0}),window.addEventListener("pointerdown",e=>{if(R||!ie||window.hyperixPressKeys&&e.target instanceof Element&&e.target.closest(window.hyperixPressKeys))return;const[o,n]=Qe(e);Y.push({x:o,y:n,age:0}),Y.length>4&&Y.shift()},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{pe=0,M.on=!1});const Ke=3.4,je=1.5;let Je=!1;function Ze(e,o,n,a){const t=Math.max(0,Math.floor(e-n)),r=Math.min(V-1,Math.ceil(e+n)),s=Math.max(0,Math.floor(o-n)),h=Math.min(he-1,Math.ceil(o+n));for(let p=s;p<=h;p++)for(let i=t;i<=r;i++){const d=a(Math.hypot(i+.5-e,p+.5-o)),u=p*V+i;d>U[u]&&(U[u]=d)}}function Ot(e){if(!Je&&!M.on&&!Y.length)return;const o=Math.exp(-e*(R?12:2.6));for(let a=0;a<U.length;a++)U[a]=U[a]<.004?0:U[a]*o;if(M.on){const a=Math.min(40,Math.max(1,Math.ceil(Math.hypot(M.x-M.fromX,M.y-M.fromY))));for(let t=1;t<=a;t++)Ze(M.fromX+(M.x-M.fromX)*t/a,M.fromY+(M.y-M.fromY)*t/a,Ke,r=>.85*Math.max(0,1-r/Ke)**1.4);M.fromX=M.x,M.fromY=M.y}for(let a=Y.length-1;a>=0;a--){const t=Y[a];if(t.age+=e,t.age>je){Y.splice(a,1);continue}const r=t.age*17,s=.9*(1-t.age/je);Ze(t.x,t.y,r+2,h=>s*Math.max(0,1-Math.abs(h-r)/1.6))}let n=0;for(let a=0;a<U.length;a++){const t=U[a];t>n&&(n=t),ze[a]=t*255}Je=n>0,N.needsUpdate=!0}const ve=new Set,xe=new Set,et=new IntersectionObserver(e=>e.forEach(o=>{o.isIntersecting?xe.add(o.target):xe.delete(o.target)}),{rootMargin:"80px"});function tt(){ve.forEach(e=>{e.isConnected||(ve.delete(e),xe.delete(e),et.unobserve(e))}),document.querySelectorAll("main, body > footer").forEach(e=>{const o=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(;o.nextNode();){const n=o.currentNode.parentElement;!o.currentNode.data.trim()||ve.has(n)||n.closest("script, style, svg, dialog")||(ve.add(n),et.observe(n))}})}let ot=0;tt(),new MutationObserver(()=>{clearTimeout(ot),ot=setTimeout(tt,150)}).observe(document.body,{childList:!0,subtree:!0});const le=11,at=document.createRange();function Wt(){const e=J/Z,o=[];let n="";xe.forEach(a=>{at.selectNodeContents(a);const t=at.getBoundingClientRect();!t.width||t.bottom<0||t.top>window.innerHeight||(o.push([t.left*e,t.top*e,t.right*e,t.bottom*e]),n+=Math.round(t.left)+","+Math.round(t.top)+","+Math.round(t.width)+","+Math.round(t.height)+";")}),n!==Te&&(Te=n,ne.fill(0),o.forEach(([a,t,r,s])=>{const h=Math.max(0,Math.floor(a-le)),p=Math.min(V-1,Math.ceil(r+le)),i=Math.max(0,Math.floor(t-le)),d=Math.min(he-1,Math.ceil(s+le));for(let u=i;u<=d;u++)for(let f=h;f<=p;f++){const x=Math.max(a-f-.5,0,f+.5-r),y=Math.max(t-u-.5,0,u+.5-s),g=Math.max(0,1-Math.hypot(x,y)/le),S=g*g*(3-2*g)*255;S>ne[u*V+f]&&(ne[u*V+f]=S)}}),_.needsUpdate=!0)}const nt=()=>{if(I)return Ne;const e=window.innerHeight;let o=0;return vt.forEach(n=>{n&&(o+=Math.min(1,Math.max(0,(e*.78-n.getBoundingClientRect().top)/(e*.6))))}),o};let lt=0;window.addEventListener("resize",()=>{clearTimeout(lt),lt=setTimeout(Ge,120)});const it=new c.Clock,Ie=new c.Vector3;let ie=!0,G=0,X=nt(),ge=0;const _t=m.uOpacity.value,st=document.querySelector("body > footer"),Ut=(P?.8:1)*(I?1.5:1);let qe=1,rt=Math.round(X),Oe=window.scrollY/window.innerHeight*2.2;function Xt(e,o){const n=R?1:1-Math.exp(-e*4),a=Math.min(q-2,Math.floor(X)),t=Math.min(1,Math.max(0,X-a)),r=t*t*(3-2*t),s=ue[a],h=ue[a+1];if(F.uColA.value.copy(s.a).lerp(h.a,r),F.uColB.value.copy(s.b).lerp(h.b,r),F.uIntensity.value=(s.k+(h.k-s.k)*r)*Ut,I)return;const p=ke?1-Math.min(1,Math.max(0,ke.getBoundingClientRect().bottom/window.innerHeight)):1,i=Math.min(1,p*1.6)*(.25+.75*qe)*Math.min(1,m.uReveal.value*1.5);F.uFade.value+=(i-F.uFade.value)*n,Oe+=(window.scrollY/window.innerHeight*2.2-Oe)*n,F.uTravel.value=Oe;const d=Math.round(o);d!==rt&&(rt=d,R||(F.uPulse.value=ge))}function ct(){if(G=0,!ie||document.hidden)return;const e=Math.min(it.getDelta(),.05);R||(ge+=e),m.uTime.value=ge;const o=nt();X+=(o-X)*(R?1:1-Math.exp(-e*4.2)),m.uMorph.value=X,st&&!I&&(qe=Math.min(1,Math.max(0,(st.getBoundingClientRect().top-window.innerHeight*.3)/(window.innerHeight*.5))),m.uOpacity.value=_t*(.1+.9*qe)),I||(Bt(),It(e)),m.uReveal.value<1&&(m.uReveal.value=Math.min(1,m.uReveal.value+e/2.6)),Xt(e,o),Ot(e),Wt();const n=window.hyperixLenis,a=n&&typeof n.velocity=="number"?Math.abs(n.velocity):0;m.uScatter.value+=(Math.min(1.6,a/22)*(1-.92*de(2-Math.abs(X-5)*2))-m.uScatter.value)*(1-Math.exp(-e*6)),k.position.x+=(me*.9-k.position.x)*(1-Math.exp(-e*2.5)),k.position.y+=(we*.6-k.position.y)*(1-Math.exp(-e*2.5)),k.lookAt(0,0,0),Ie.set(Fe.x,Fe.y,.5).unproject(k).sub(k.position).normalize();const t=-k.position.z/Ie.z;m.uPointer.value.copy(k.position).addScaledVector(Ie,t),m.uPointerStrength.value+=(pe-m.uPointerStrength.value)*(1-Math.exp(-e*5)),pe*=Math.exp(-e*.8),ee.rotation.y=Math.sin(ge*.12)*.12+me*.08,ee.rotation.x=we*-.05,ae.render(Ee,k),v&&v.frame&&(v.frame(),v.frame=null),G=requestAnimationFrame(ct)}function We(){G||!ie||document.hidden||(it.getDelta(),G=requestAnimationFrame(ct))}function ut(){G&&cancelAnimationFrame(G),G=0}document.addEventListener("visibilitychange",()=>document.hidden?ut():We()),window.stopThreeScene=function(){ie=!1,ut(),oe.style.display="none"},window.startThreeScene=function(){ie=!0,oe.style.display="block",We()};const ht=(document.getElementById("top")||{}).nextElementSibling||null;ht&&ht.getBoundingClientRect().top>=window.innerHeight*.95?window.stopThreeScene():We()}})();
