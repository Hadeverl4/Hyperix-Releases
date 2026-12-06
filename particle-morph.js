"use strict";(function(){"use strict";const W=document.getElementById("webgl-canvas");if(!W)return;const h=window.THREE,xe=(()=>{try{const e=document.createElement("canvas");return!!(e.getContext("webgl")||e.getContext("experimental-webgl"))}catch{return!1}})();if(!h||!xe){W.style.display="none";return}const G=window.matchMedia("(prefers-reduced-motion: reduce)").matches,I=window.innerWidth<768,re={galaxy:0}[document.documentElement.dataset.hxParticles],H=re!==void 0,y=H?I?5e3:9e3:I?7e3:(navigator.hardwareConcurrency||8)<=4?11e3:18e3,T=7,Me=["features","content-sources","content-policy","p2p-preview","changelog","contributors"].map(e=>document.getElementById(e)),t=(()=>{let e=49734321;return()=>(e=e*1664525+1013904223>>>0)/4294967296})(),w=e=>new h.Color(e),P=(e,s,c)=>e.clone().lerp(s,c);function be(e,s){const a=Array.from({length:9},()=>{const r=t()*2-1,m=t()*Math.PI*2,l=Math.sqrt(1-r*r);return new h.Vector3(l*Math.cos(m),r,l*Math.sin(m))}),o=[];for(let r=0;r<a.length;r++)o.push([r,(r+1+Math.floor(t()*3))%a.length]);const f=w("#0f766e"),u=w("#38bdf8"),n=w("#4ade80"),v=w("#ecfdf5"),i=new h.Vector3;for(let r=0;r<y;r++){const m=t();let l;if(m<.62){const d=r+.5,g=Math.acos(1-2*(d/y)),p=Math.PI*(1+Math.sqrt(5))*d;i.set(Math.sin(g)*Math.cos(p),Math.cos(g),Math.sin(g)*Math.sin(p)).multiplyScalar(4.6),l=P(f,u,t()*.55)}else if(m<.93){const[d,g]=o[Math.floor(t()*o.length)],p=t();i.copy(a[d]).lerp(a[g],p).normalize().multiplyScalar(4.6*(1+.32*Math.sin(Math.PI*p))),l=P(n,v,t()*.35)}else{const d=a[Math.floor(t()*a.length)];i.copy(d).multiplyScalar(4.6).add(new h.Vector3(t()-.5,t()-.5,t()-.5).multiplyScalar(.35)),l=v}e.set([i.x,i.y,i.z],r*3),s.set([l.r,l.g,l.b],r*3)}}function ye(e,s){const f=["#5b8f2a","#6fa83a","#4c7d24","#7fbf43","#5f9a30"].map(w),u=["#7a5230","#8d613a","#6a4527","#9b6e45","#5c3c22"].map(w),n=(m,l,d)=>{const g=Math.sin(m*91.7+l*12.9898+d*78.233)*43758.5453;return g-Math.floor(g)},v=.42,i=Math.cos(v),r=Math.sin(v);for(let m=0;m<y;m++){const l=Math.floor(t()*6),d=Math.floor(t()*16),g=Math.floor(t()*16),p=(d+.22+t()*.56)*.325-2.6,M=(g+.22+t()*.56)*.325-2.6;let S,b,C;l===0?(S=p,b=2.6,C=M):l===1?(S=p,b=-2.6,C=M):l===2?(S=p,b=-M,C=2.6):l===3?(S=-p,b=-M,C=-2.6):l===4?(S=2.6,b=-M,C=p):(S=-2.6,b=-M,C=-p);const N=n(l,d,g);let F;if(l===0)F=f[Math.floor(N*f.length)];else if(l===1)F=u[Math.floor(N*u.length)];else{const Ve=2+(n(l+7,d,0)>.55?1:0)+(n(l+3,d,1)>.82?1:0);F=g<Ve?f[Math.floor(N*f.length)]:u[Math.floor(N*u.length)]}const qe=b*i-C*r,Ue=b*r+C*i;e.set([S,qe,Ue],m*3);const ie=[1.9,.9,1.5,1.15,1.3,1.05][l];s.set([F.r*ie,F.g*ie,F.b*ie],m*3)}}function Se(e,s){const c=w("#c4b5fd"),a=w("#6366f1"),o=w("#1e1b4b"),f=1.12,u=Math.cos(f),n=Math.sin(f);for(let v=0;v<y;v++){const i=Math.pow(t(),.7)*13.5,m=Math.floor(t()*3)*(Math.PI*2/3)+i*.42+(t()-.5)*(.9-i*.03),l=Math.cos(m)*i,d=Math.sin(m)*i,g=(t()-.5)*(1.1-i*.06),p=i<2.2?P(c,a,i/2.2):P(a,o,Math.min(1,(i-2.2)/11));e.set([l,g*u-d*n,g*n+d*u],v*3),s.set([p.r,p.g,p.b],v*3)}}function Ae(e,s){const u=w("#4f46e5"),n=w("#22d3ee"),v=w("#e0e7ff"),i=w("#ffffff");for(let r=0;r<y;r++){const m=t();let l,d,g,p;if(m<.66){const M=t(),S=t()<.5?0:Math.PI,b=M*3.4*Math.PI*2+S,C=(t()-.5)*.22;l=Math.cos(b)*(2.1+C),g=Math.sin(b)*(2.1+C),d=(M-.5)*10,p=P(u,n,M)}else if(m<.92){const M=Math.floor(t()*34),S=(M+.5)/34,b=S*3.4*Math.PI*2,C=t()*2-1;l=Math.cos(b)*2.1*C,g=Math.sin(b)*2.1*C,d=(S-.5)*10,p=P(v,n,.35)}else{const M=Math.floor(t()*15),S=(M+.5)/15,b=S*3.4*Math.PI*2;l=Math.cos(b)*2.1+(t()-.5)*.3,g=Math.sin(b)*2.1+(t()-.5)*.3,d=(S-.5)*10+(t()-.5)*.3,p=i}e.set([l,d,g],r*3),s.set([p.r,p.g,p.b],r*3)}}function Ce(e,s){const c=w("#312e81"),a=w("#64748b");for(let o=0;o<y;o++){const f=P(c,a,t()).multiplyScalar(.55+t()*.35);e.set([(t()-.5)*34,(t()-.5)*20,(t()-.5)*12],o*3),s.set([f.r,f.g,f.b],o*3)}}function ze(e,s){const c=w("#db2777"),a=w("#f9a8d4"),o=w("#a78bfa"),f=w("#ffffff");for(let u=0;u<y;u++){const n=t()*Math.PI*2,v=t()<.34,i=v?.97+t()*.05:Math.sqrt(t())*.96,r=16*Math.pow(Math.sin(n),3),m=13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n),l=Math.sqrt(Math.max(0,1-i*i))*1.05+.08,d=v?(t()-.5)*.25:(t()<.5?-1:1)*l*(.85+t()*.15),g=r*i*.25,p=(m*i+2.5)*.25,M=t()<.04?f:P(P(c,a,(p+3.6)/7.2),o,Math.max(0,g/4)*.55);e.set([g,p,d],u*3),s.set([M.r,M.g,M.b],u*3)}}function Pe(e,s){const c=w("#7c3aed"),a=w("#c4b5fd");for(let o=0;o<y;o++){const f=t()*2-1,u=t()*Math.PI*2,n=Math.sqrt(1-f*f)*3.6,v=P(c,a,t());e.set([n*Math.cos(u),f*3.6,n*Math.sin(u)],o*3),s.set([v.r,v.g,v.b],o*3)}}function Re(e,s,c){const o=document.createElement("canvas");o.width=o.height=220;const f=o.getContext("2d",{willReadFrequently:!0});f.drawImage(c,0,0,220,220);const u=f.getImageData(0,0,220,220).data,n=[];for(let i=0;i<220;i++)for(let r=0;r<220;r++)u[(i*220+r)*4+3]>120&&n.push(r,i);if(n.length<200)return!1;const v=8.2;for(let i=0;i<y;i++){const r=Math.floor(t()*(n.length/2))*2,m=n[r]+t(),l=n[r+1]+t(),d=(Math.floor(l)*220+Math.floor(m))*4;e.set([(m/220-.5)*v,-(l/220-.5)*v,(t()-.5)*.9],i*3),s.set([u[d]/255*.75,u[d+1]/255*.75,u[d+2]/255*.75],i*3)}return!0}const B=new h.BufferGeometry,z=[],R=[];for(let e=0;e<T;e++)z.push(new Float32Array(y*3)),R.push(new Float32Array(y*3));Se(z[0],R[0]),Pe(z[1],R[1]),ye(z[2],R[2]),Ce(z[3],R[3]),be(z[4],R[4]),Ae(z[5],R[5]),ze(z[6],R[6]);const le=new Float32Array(y);for(let e=0;e<y;e++)le[e]=t();const $=e=>Math.round(Math.min(1,Math.max(0,e/2))*127),J=[new Float32Array(y*4),new Float32Array(y*4)],se=()=>{for(let e=0;e<T;e++){const s=J[e>>2],c=R[e];for(let a=0;a<y;a++)s[a*4+(e&3)]=$(c[a*3])*16384+$(c[a*3+1])*128+$(c[a*3+2])}};se(),B.setAttribute("position",new h.BufferAttribute(z[0],3));for(let e=1;e<T;e++)B.setAttribute("aS"+e,new h.BufferAttribute(z[e],3));B.setAttribute("aCA",new h.BufferAttribute(J[0],4)),B.setAttribute("aCB",new h.BufferAttribute(J[1],4)),B.setAttribute("aRand",new h.BufferAttribute(le,1)),B.boundingSphere=new h.Sphere(new h.Vector3,40);const U=new Image;U.decoding="async",U.onload=()=>{try{Re(z[1],R[1],U)&&(se(),B.attributes.aS1.needsUpdate=!0,B.attributes.aCA.needsUpdate=!0)}catch(e){console.warn("Hyperix particle logo sampling failed",e)}},U.src="./assets/hyperix-artwork-main.png";const x={uTime:{value:0},uMorph:{value:0},uReveal:{value:G?1:0},uScatter:{value:0},uSize:{value:I?4.4:4.6},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,1.75)},uOpacity:{value:I?.6:.85},uPointer:{value:new h.Vector3(999,999,0)},uPointerStrength:{value:0},uOffset:{value:Array.from({length:T},()=>new h.Vector3)},uScale:{value:new Array(T).fill(1)},uSpin:{value:[.035,0,.22,.02,.16,.2,0]}},ke=`
    uniform float uTime, uMorph, uReveal, uScatter, uSize, uPixelRatio, uPointerStrength;
    uniform vec3 uPointer;
    uniform vec3 uOffset[${T}];
    uniform float uScale[${T}];
    uniform float uSpin[${T}];
    attribute vec3 aS1; attribute vec3 aS2; attribute vec3 aS3; attribute vec3 aS4; attribute vec3 aS5; attribute vec3 aS6;
    attribute vec4 aCA; attribute vec4 aCB;
    attribute float aRand;
    varying vec3 vColor;
    varying float vAlpha;

    vec3 place(vec3 p, int k) {
      float a = 0.0; float s = 1.0; vec3 o = vec3(0.0);
      if (k == 0) { a = uSpin[0]; s = uScale[0]; o = uOffset[0]; }
      else if (k == 1) { a = uSpin[1]; s = uScale[1]; o = uOffset[1]; }
      else if (k == 2) { a = uSpin[2]; s = uScale[2]; o = uOffset[2]; }
      else if (k == 3) { a = uSpin[3]; s = uScale[3]; o = uOffset[3]; }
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
      w = stage(5.0); p = mix(p, place(aS5, 5), w); col = mix(col, unpack(aCB.y), w); swirl += w * (1.0 - w);
      w = stage(6.0); p = mix(p, place(aS6, 6), w); col = mix(col, unpack(aCB.z), w); swirl += w * (1.0 - w);

      vec3 dir = normalize(vec3(sin(aRand * 91.7), cos(aRand * 47.3), sin(aRand * 13.1 + 1.0)) + 0.0001);
      // Particles swirl through space between two shapes, then settle.
      p += vec3(sin(aRand * 40.0 + uTime * 1.3), cos(aRand * 23.0 + uTime * 1.1), sin(aRand * 57.0 + uTime * 0.9)) * swirl * 9.0;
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
      gl_Position = projectionMatrix * view;
      gl_PointSize = uSize * (0.55 + aRand * 0.9) * uPixelRatio * (12.0 / -view.z);
      vColor = col + force * 0.35;
      vAlpha = (0.55 + 0.45 * (0.5 + 0.5 * sin(uTime * 1.6 + aRand * 60.0))) * reveal;
    }`,Te=`
    uniform float uOpacity;
    varying vec3 vColor;
    varying float vAlpha;
    void main() {
      vec2 c = gl_PointCoord - 0.5;
      float d = length(c);
      if (d > 0.5) discard;
      float a = pow(smoothstep(0.5, 0.0, d), 1.25) * vAlpha * uOpacity;
      gl_FragColor = vec4(vColor * a, a);
    }`,Be=new h.ShaderMaterial({uniforms:x,vertexShader:ke,fragmentShader:Te,transparent:!0,depthWrite:!1,blending:h.AdditiveBlending}),V=new h.Points(B,Be);V.frustumCulled=!1;const K=new h.Scene,A=new h.PerspectiveCamera(50,window.innerWidth/window.innerHeight,.1,120);A.position.set(0,0,18);const _=new h.WebGLRenderer({canvas:W,alpha:!0,antialias:!1,powerPreference:"high-performance"});_.setPixelRatio(x.uPixelRatio.value),_.setSize(window.innerWidth,window.innerHeight),K.add(V);const D=[["#4f46e5","#a78bfa",1],["#7c3aed","#22d3ee",1],["#059669","#38bdf8",.95],["#1e3a8a","#475569",.5],["#0d9488","#4ade80",.95],["#d97706","#6366f1",.9],["#db2777","#a78bfa",.85]].map(([e,s,c])=>({a:w(e),b:w(s),k:c})),k={uTime:x.uTime,uTravel:{value:0},uPulse:{value:-100},uIntensity:{value:1},uFade:{value:H?1:0},uGrid:{value:H?0:1},uHorizon:{value:I?.2:.34},uAspect:{value:window.innerWidth/window.innerHeight},uColA:{value:D[0].a.clone()},uColB:{value:D[0].b.clone()},uMouse:{value:new h.Vector2(.5,.5)},uMouseOn:x.uPointerStrength},He=new h.ShaderMaterial({uniforms:k,extensions:{derivatives:!0},depthTest:!1,depthWrite:!1,blending:h.NoBlending,vertexShader:`
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      uniform float uTime, uTravel, uPulse, uIntensity, uFade, uGrid, uHorizon, uAspect, uMouseOn;
      uniform vec3 uColA, uColB;
      uniform vec2 uMouse;
      varying vec2 vUv;
      float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) { float v = 0.0, a = 0.5; mat2 turn = mat2(0.8, 0.6, -0.6, 0.8); for (int i = 0; i < 3; i++) { v += a * noise(p); p = turn * p * 2.03 + 17.1; a *= 0.5; } return v; }
      void main() {
        vec2 uv = vUv;
        float t = uTime, above = uv.y - uHorizon;
        vec3 col = vec3(0.0);
        vec2 m = (uv - uMouse) * vec2(uAspect, 1.0);
        float spot = exp(-dot(m, m) * 9.0) * uMouseOn;

        // Aurora curtains: a domain-warped band with drifting vertical rays.
        if (above > -0.02) {
          float x = (uv.x - 0.5) * max(uAspect, 1.25);
          float n = fbm(vec2(x * 0.9 + t * 0.025, t * 0.05));
          float band = exp(-pow((uv.y - (uHorizon + 0.26 + (n - 0.5) * 0.28)) * 4.2, 2.0));
          float rays = smoothstep(0.25, 0.85, fbm(vec2(x * 5.5 + n * 3.0, uv.y * 0.8 - t * 0.08)));
          float n2 = fbm(vec2(x * 1.4 - t * 0.02 + 5.0, t * 0.04 + 3.0));
          float band2 = exp(-pow((uv.y - (uHorizon + 0.5 + n2 * 0.1)) * 6.0, 2.0)) * 0.45;
          vec3 tint = mix(uColA, uColB, smoothstep(0.2, 0.8, n + rays * 0.3));
          col += tint * (band * (0.35 + 0.65 * rays) * 0.55 + band2 * rays * 0.4) * smoothstep(0.0, 0.12, above) * (1.0 + spot * 0.6);
        }
        float hz = abs(above);
        col += uColB * (exp(-hz * 70.0) * 0.35 + exp(-hz * 9.0) * 0.07);

        // Voxel grid floor in perspective, scrolled forward by page travel.
        if (above < 0.0 && uGrid > 0.0) {
          float depth = 0.9 / max(-above, 0.0015);
          vec2 w = vec2((uv.x - 0.5) * uAspect * depth, depth + uTravel);
          vec2 cell = floor(w);
          vec2 edge = 0.5 - abs(fract(w) - 0.5);
          vec2 line = 1.0 - smoothstep(vec2(0.0), fwidth(w) * 1.5, edge);
          float grid = max(line.x, line.y);
          float fog = exp(-depth * 0.06) * smoothstep(0.0, 0.05, -above);
          float age = t - uPulse;
          float wave = exp(-pow((depth - age * 14.0) * 0.6, 2.0)) * exp(-age * 0.7) * step(0.0, age);
          float r = hash(cell);
          float lit = step(0.94, r) * (0.55 + 0.45 * sin(t * 1.4 + r * 60.0));
          float near = spot * 2.2;
          vec3 lineCol = mix(uColA, uColB, 0.5 + 0.5 * sin(cell.x * 0.35 + t * 0.2));
          col += (lineCol * grid * (0.34 + near * 0.7 + wave * 1.1)
            + uColB * lit * (0.22 + wave * 0.6 + near * 0.5)
            + uColB * wave * 0.08) * fog * uGrid;
          // Aurora light reflected on the floor just below the horizon.
          col += mix(uColA, uColB, 0.6) * exp(above * 9.0) * 0.1 * uGrid;
        }

        float shade = smoothstep(0.35, 0.9, length((uv - 0.5) * vec2(1.0, 1.15))) * 0.55;
        col *= uIntensity * uFade;
        float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(t) * 37.0, vec2(0.06711056, 0.00583715))));
        col = max(col + (dither - 0.5) * 0.016 * uFade, 0.0);
        // Premultiplied output: light adds over the page, the vignette darkens it.
        float alpha = clamp(max(max(col.r, col.g), col.b) + shade * uFade, 0.0, 1.0);
        gl_FragColor = vec4(min(col, vec3(alpha)), alpha);
      }`}),Q=new h.Mesh(new h.PlaneGeometry(2,2),He);Q.frustumCulled=!1,Q.renderOrder=-1,K.add(Q);const Ee=[[0,0,1.15],[0,-1.2,1.5],[9.4,-1.1,.8],[0,0,1.2],[0,-.4,1.12],[-8.4,-4.4,.55],[-8,-2,.7]],Ie=[[0,0,.8],[0,.2,.7],[0,.6,.6],[0,0,.9],[0,.4,.66],[0,0,.62],[0,.4,.6]],Oe=[{shape:5,name:"changelog",box:[5,10.6]},{shape:6,name:"credits",box:[8.4,7.6]}].map(e=>({...e,els:Array.from(document.querySelectorAll(`[data-hx-shape-slot="${e.name}"]`))})).filter(e=>e.els.length),Z=Math.tan(h.MathUtils.degToRad(25))*18;function Fe(){const e=window.innerWidth,s=window.innerHeight,c=Z*A.aspect;Oe.forEach(a=>{const o=a.els.map(n=>n.getBoundingClientRect()).find(n=>n.width>0&&n.height>0);if(!o)return;const f=o.width/e*2*c,u=o.height/s*2*Z;x.uOffset.value[a.shape].set(((o.left+o.width/2)/e*2-1)*c,(1-(o.top+o.height/2)/s*2)*Z,0),x.uScale.value[a.shape]=Math.min(f/a.box[0],u/a.box[1])*.92})}function ce(){const e=window.innerWidth/window.innerHeight;A.aspect=e,A.updateProjectionMatrix(),k.uAspect.value=e,_.setSize(window.innerWidth,window.innerHeight);const s=Math.tan(h.MathUtils.degToRad(25))*18*e;(e<1?Ie:Ee).forEach(([a,o,f],u)=>{const n=Math.max(0,s-4.3*f);x.uOffset.value[u].set(Math.min(a,n),o,0),x.uScale.value[u]=f})}ce();const ee=new h.Vector2(9,9);let Y=0,L=0,q=0;window.addEventListener("pointermove",e=>{e.pointerType!=="touch"&&(L=e.clientX/window.innerWidth*2-1,q=-(e.clientY/window.innerHeight)*2+1,ee.set(L,q),Y=1)},{passive:!0}),document.addEventListener("pointerleave",()=>{Y=0});const ue=()=>{if(H)return re;const e=window.innerHeight;let s=0;return Me.forEach(c=>{c&&(s+=Math.min(1,Math.max(0,(e*.78-c.getBoundingClientRect().top)/(e*.6))))}),s};let fe=0;window.addEventListener("resize",()=>{clearTimeout(fe),fe=setTimeout(ce,120)});const he=new h.Clock,te=new h.Vector3;let j=!0,E=0,O=ue(),X=0;const We=x.uOpacity.value,de=document.querySelector("body > footer"),pe=document.getElementById("top"),Ge=(I?.72:1)*(H?.6:1);let ae=1,ve=Math.round(O),oe=window.scrollY/window.innerHeight*2.2;function Le(e,s){const c=G?1:1-Math.exp(-e*4),a=Math.min(T-2,Math.floor(O)),o=Math.min(1,Math.max(0,O-a)),f=o*o*(3-2*o),u=D[a],n=D[a+1];if(k.uColA.value.copy(u.a).lerp(n.a,f),k.uColB.value.copy(u.b).lerp(n.b,f),k.uIntensity.value=(u.k+(n.k-u.k)*f)*Ge,k.uMouse.value.set((L+1)/2,(q+1)/2),H)return;const v=pe?1-Math.min(1,Math.max(0,pe.getBoundingClientRect().bottom/window.innerHeight)):1,i=Math.min(1,v*1.6)*(.25+.75*ae)*Math.min(1,x.uReveal.value*1.5);k.uFade.value+=(i-k.uFade.value)*c,oe+=(window.scrollY/window.innerHeight*2.2-oe)*c,k.uTravel.value=oe;const r=Math.round(s);r!==ve&&(ve=r,G||(k.uPulse.value=X))}function we(){if(E=0,!j||document.hidden)return;const e=Math.min(he.getDelta(),.05);G||(X+=e),x.uTime.value=X;const s=ue();O+=(s-O)*(G?1:1-Math.exp(-e*4.2)),x.uMorph.value=O,de&&!H&&(ae=Math.min(1,Math.max(0,(de.getBoundingClientRect().top-window.innerHeight*.3)/(window.innerHeight*.5))),x.uOpacity.value=We*(.1+.9*ae)),H||Fe(),x.uReveal.value<1&&(x.uReveal.value=Math.min(1,x.uReveal.value+e/2.6)),Le(e,s);const c=window.hyperixLenis,a=c&&typeof c.velocity=="number"?Math.abs(c.velocity):0;x.uScatter.value+=(Math.min(1.6,a/22)-x.uScatter.value)*(1-Math.exp(-e*6)),A.position.x+=(L*.9-A.position.x)*(1-Math.exp(-e*2.5)),A.position.y+=(q*.6-A.position.y)*(1-Math.exp(-e*2.5)),A.lookAt(0,0,0),te.set(ee.x,ee.y,.5).unproject(A).sub(A.position).normalize();const o=-A.position.z/te.z;x.uPointer.value.copy(A.position).addScaledVector(te,o),x.uPointerStrength.value+=(Y-x.uPointerStrength.value)*(1-Math.exp(-e*5)),Y*=Math.exp(-e*.8),V.rotation.y=Math.sin(X*.12)*.12+L*.08,V.rotation.x=q*-.05,_.render(K,A),E=requestAnimationFrame(we)}function ne(){E||!j||document.hidden||(he.getDelta(),E=requestAnimationFrame(we))}function me(){E&&cancelAnimationFrame(E),E=0}document.addEventListener("visibilitychange",()=>document.hidden?me():ne()),window.stopThreeScene=function(){j=!1,me(),W.style.display="none"},window.startThreeScene=function(){j=!0,W.style.display="block",ne()};const ge=(document.getElementById("top")||{}).nextElementSibling||null;ge&&ge.getBoundingClientRect().top>=window.innerHeight*.95?window.stopThreeScene():ne()})();
