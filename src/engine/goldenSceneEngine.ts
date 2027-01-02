/* WebGL2 Golden Scene Engine:
 * Fullscreen photo with segmentation mask (LUCAS [head] ARRUDA) ->
 * interactive mouse heat-map golden bit decode ->
 * scroll dissolve into 72k+ orbiting golden bits ->
 * 3D golden particle computer (monitor, stand, keyboard, mouse) ->
 * undulating 3D golden bit floor (live wallpaper behind Arruda OS).
 */

export interface GoldenSceneUniforms {
  uT: number;
  uZoom: number;
  uWave: number;
  uPC: number;
  uGiro: number;
  uPCRot: [number, number];
  uPCPos: [number, number, number];
  uMouse: [number, number];
  uToque: number;
  uWall: number;
}

export interface GoldenSceneEngine {
  readonly D: number;
  readonly asp: number;
  readonly sh: number;
  iniciar: (
    canvas: HTMLCanvasElement,
    src: { foto: string; mapa: string }
  ) => Promise<void>;
  medir: () => void;
  aquecer: (x0: number, y0: number, x1: number, y1: number, dt: number) => void;
  desenhar: (e: GoldenSceneUniforms) => void;
  aliviar: () => boolean;
  destruir: () => void;
}

interface CompiledProgram {
  p: WebGLProgram;
  u: Record<string, WebGLUniformLocation | null>;
}

export function createGoldenSceneEngine(): GoldenSceneEngine {
  const D = 3.2;
  const F = 16 / 9;
  const GX = 320;
  const GY = 180;

  const COMUM = `#version 300 es
  precision highp float; precision highp int;
  const float D=${D.toFixed(2)}, F=${F.toFixed(6)}; const vec2 G=vec2(${GX}.,${GY}.);
  uniform float uT,uAsp,uH,uWave,uZoom;
  float hash(ivec2 c){uint n=uint(c.x)*374761393u+uint(c.y)*668265263u;n=(n^(n>>13))*1274126177u;return float((n^(n>>16))&65535u)/65535.;}
  float limiar(ivec2 c,bool eu){if(eu)return .8+.13*(1.-(float(c.y)+.5)/G.y)+.06*hash(c);
    vec2 u=(vec2(c)+.5)/G;float r=clamp(length((u-vec2(.5,.3))*vec2(1.15,.72))/.6,0.,1.);
    return .05+.45*(1.-r)+.2*hash(c/9)+.15*hash(c);}
  `;

  const FOTO_V = `#version 300 es
  in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

  // Luxury Obsidian & Gold palette for photo + behind-head typography + golden bit decode
  const FOTO_F =
    COMUM +
    `
  uniform sampler2D uFoto,uMapa,uTxt,uGl,uCalor; uniform vec2 uRes; out vec4 o;
  const vec3 preto=vec3(.035,.033,.038), creme=vec3(1.,.955,.86), ouroTxt=vec3(.98,.72,.16);
  vec2 quadro(vec2 p){
    float yOff = uAsp <= 1.0 ? 0.18 : 0.0;
    return vec2(p.x/(uH*F),-(p.y + yOff)/uH)*.5+.5;
  }
  vec3 compor(vec2 p,bool cen){
    vec2 uv=quadro(p); float m=smoothstep(.15,.75,texture(uMapa,uv).r); vec3 f=texture(uFoto,uv).rgb, c;
    if(cen){
      vec3 fundo=f*.56; fundo=mix(vec3(dot(fundo,vec3(.3,.6,.1))),fundo,1.1);
      vec2 t=texture(uTxt,vec2(p.x/uAsp,p.y)*.5+.5).rg;
      if(uAsp > 1.0){
        vec3 corLetra = p.x > 0.0 ? ouroTxt : creme;
        c=mix(mix(mix(fundo,corLetra,t.r),f*1.04,m),ouroTxt,t.g);
      } else {
        c=mix(fundo,f*1.04,m);
        c=mix(c,creme,t.r);
        c=mix(c,ouroTxt,t.g);
      }
      c*=1.-.80*smoothstep(-.08,-1.,p.y)*(1.-t.g); c*=1.-.38*smoothstep(.55,1.,p.y)*(1.-t.r);
    } else c=mix(preto,f*1.04*(1.-.80*smoothstep(-.08,-1.,p.y)),m);
    return c;}
  void main(){
    vec2 p=(gl_FragCoord.xy/uRes*2.-1.)*vec2(uAsp,1.)/uZoom, uv=quadro(p), g=uv*G; ivec2 c=ivec2(floor(g));
    vec2 cc=((vec2(c)+.5)/G*2.-1.)*vec2(uH*F,-uH);
    float w=uWave*1.22, m=smoothstep(.15,.75,texture(uMapa,uv).r), e=limiar(c,false)-w; bool cen=e>0.;
    if(!cen&&(m<.02||limiar(c,true)<=w)){o=vec4(preto,1.);return;}
    float fase=0.0;
    if(m>.3&&uWave>0.){
      float y=(float(c.y)+.5)/G.y, conv=y<.42?.57+.14*(.42-y)+.05*hash(c):.2+.52*(1.-y)+.1*hash(c/5)+.07*hash(c);
      float varre=smoothstep(.05,0.,abs(y-1.1+1.3*fract(uT*.22)))*smoothstep(0.,.12,w)*.4*step(.35,hash(c+int(uT*8.)));
      fase=max(fase,max(smoothstep(0.,.16,w-conv),varre));}
    vec3 k=compor(p,cen);
    if(fase>.08){
      vec3 q=mix(preto,compor(cc,cen),cen?1.:m);
      if(fase>.45&&hash(c+71)<.84){
        float um=step(.5,hash(c+ivec2(int(uT*(1.+3.*hash(c+5))+hash(c)*9.)*31,0)));
        float gl=textureLod(uGl,vec2((fract(g.x)+um)*.5,fract(g.y)),log2(128./max(1.,uRes.y*uH*uZoom/G.y))).r;
        float l=smoothstep(.02,.92,dot(k,vec3(.3,.59,.11)));
        vec3 v=mix(vec3(.24,.12,.015),vec3(.96,.62,.04),smoothstep(0.,.6,l));
        v=mix(v,vec3(1.,.95,.78),smoothstep(.6,1.,l));
        q=v*(.36+.95*gl)*(.38+.82*l);}
      k=q;
    }
    float borda=smoothstep(.1,0.,e)*step(.0001,uWave)*(1.-m)*(cen?1.:0.);
    if(borda>0.){
      float n=hash(ivec2(c.y/2,int(uT*9.)));
      vec3 b=compor(cc+vec2((n-.5)*.14*borda,0.),true);
      k=mix(b,vec3(1.,.74,.18)*dot(b,vec3(.3,.59,.11))*1.55,borda*.92);}
    k+=(hash(ivec2(gl_FragCoord.xy)+int(uT*24.)*7)-.5)*.028; o=vec4(k,1.);}`;

  // Golden particles orbiting -> 3D golden computer -> undulating 3D golden bit floor
  const BIT_V =
    COMUM +
    `
  in vec2 aUV; in vec4 aM; in vec3 aCol; in vec4 aPC; in vec4 aR;
  uniform sampler2D uTxt,uMapa; uniform vec2 uRes,uPCRot,uMouse; uniform vec3 uPCPos; uniform float uPC,uGiro,uWall,uToque;
  out vec3 vC; flat out float vG;
  vec3 girar(vec3 p,vec2 r){float c=cos(r.y),s=sin(r.y);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);c=cos(r.x);s=sin(r.x);return vec3(p.x,p.y*c+p.z*s,-p.y*s+p.z*c);}
  void main(){
    vec3 Q,cor; float lum,alfa,tam,ouro=1.;
    if(uWall<.5){
      float yOff = uAsp <= 1.0 ? 0.18 : 0.0;
      vec2 h=vec2((aUV.x*2.-1.)*uH*F,(1.-aUV.y*2.)*uH - yOff); ivec2 cel=ivec2(floor(aUV*G));
      float solto=uWave*1.22-limiar(cel,aM.y>.5);
      vec2 t=texture(uTxt,vec2(h.x/uAsp,h.y)*.5+.5).rg; float letra=max(t.r,t.g)*(1.-aM.y);
      float mR=smoothstep(0.,.2,solto), mB=smoothstep(aR.x*.5,aR.x*.5+.5,uPC);
      float an=aR.x*6.28318+uGiro*(1.3-.5*aR.y), raio=mix(.92,1.75,aR.y);
      vec3 R=vec3(cos(an)*raio*max(uAsp*.82,.5),sin(an)*raio,(aR.z-.5)*2.+.25*sin(an*3.+uT*.4));
      Q=mix(vec3(h*uZoom,0.),R,mR)+sin(mR*3.14159)*(aR.wzy-.5)*vec3(.5,.5,1.1);
      vec3 C=girar(aPC.xyz,uPCRot)+uPCPos; C.y+=sin(uT*.9+aR.x*40.)*.0025;
      Q=mix(Q,C,mB)+sin(mB*3.14159)*(aR.zxy-.5)*1.2;
      lum=mix(mix(max(aM.x,letra),.22+.62*aR.w*aR.w,mR),aPC.w,mB); alfa=step(0.,solto);
      tam=mix(mix(2.*uH/G.y*1.25,.026,mR),.0155,mB); ouro=aM.y>.5&&hash(cel+71)<.84?1.:smoothstep(0.,.13,solto);
      cor=mix(aCol*1.28,vec3(1.,.94,.80),letra);
    } else {
      float x=(floor(aR.x*190.)+.5)/190.*9.-4.5, z=1.5-floor(aR.y*120.)/120.*9.;
      float o=sin(x*1.5+uT*.45)*.5+sin(z*1.9-uT*.6+x*.7)*.5;
      Q=vec3(x,-.66+o*.13,z); lum=(.11+.22*(o*.5+.5))*smoothstep(-7.5,-1.,z); alfa=1.; tam=.03; cor=vec3(0.);
    }
    float w=(D-Q.z)/D; vec2 tela=Q.xy/max(w,.01), dm=tela-uMouse;
    if(uWall<.5){
      vec2 v=vec2(tela.x/(uH*F),-tela.y/uH)/uZoom*.5+.5;
      if(texture(uMapa,v).r>.3&&limiar(ivec2(floor(v*G)),true)>uWave*1.22)alfa=0.;}
    float r=length(dm);
    float emp=smoothstep(.4,0.,r)*uWall*uToque; Q.y+=emp*.12*w; lum+=emp*.35;
    gl_Position=w<.04||alfa<.01||lum<.02?vec4(9.,9.,9.,1.):vec4(Q.x/uAsp,Q.y,0.,w);
    float px=tam*.5*uRes.y/max(w,.04); gl_PointSize=clamp(px,1.5,uRes.y*.09);
    lum=clamp(lum+step(.985,hash(ivec2(gl_VertexID,int(uT*6.))))*.4,0.,1.);
    vec3 g=mix(vec3(.34,.16,.02),vec3(.98,.66,.08),smoothstep(0.,.60,lum));
    g=mix(g,vec3(1.,.96,.82),smoothstep(.66,1.,lum));
    vC=mix(cor,g*pow(lum,1.08)*1.32,ouro)*alfa*smoothstep(.04,.3,w)*min(1.,px/3.);
    vG=step(.5,hash(ivec2(gl_VertexID,int(uT*(.4+aR.y*2.5)+aR.x*9.))));
  }`;

  const BIT_F = `#version 300 es
  precision highp float; in vec3 vC; flat in float vG; uniform sampler2D uGl; out vec4 o;
  void main(){float a=texture(uGl,vec2((gl_PointCoord.x+vG)*.5,gl_PointCoord.y)).r;if(a<.03)discard;o=vec4(vC*a,1.);}`;

  let gl: WebGL2RenderingContext | null = null;
  let cv: HTMLCanvasElement | null = null;
  let pF: CompiledProgram | null = null;
  let pB: CompiledProgram | null = null;
  let vF: WebGLVertexArrayObject | null = null;
  let vB: WebGLVertexArrayObject | null = null;
  const bufs: Record<string, WebGLBuffer | null> = {};
  let N = 0;
  const tex: Record<string, WebGLTexture | null> = {};
  let pixels: { foto: Uint8ClampedArray; mapa: Uint8ClampedArray } | null = null;
  let asp = 1;
  let H = 1;
  let sh = 0.46;
  let pronto = false;
  let escala = 1;
  let destroyed = false;

  const prog = (v: string, f: string): CompiledProgram => {
    if (!gl) throw new Error("No WebGL2 context");
    const p = gl.createProgram();
    if (!p) throw new Error("Failed to create program");
    for (const [t, s] of [
      [gl.VERTEX_SHADER, v],
      [gl.FRAGMENT_SHADER, f],
    ] as const) {
      const x = gl.createShader(t);
      if (!x) throw new Error("Failed to create shader");
      gl.shaderSource(x, s);
      gl.compileShader(x);
      if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(x) || "Shader compile error");
      }
      gl.attachShader(p, x);
      gl.deleteShader(x);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(p) || "Program link error");
    }
    const u: Record<string, WebGLUniformLocation | null> = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(p, i);
      if (info) u[info.name] = gl.getUniformLocation(p, info.name);
    }
    return { p, u };
  };

  const textura = (
    src: HTMLImageElement | HTMLCanvasElement,
    mip = false
  ): WebGLTexture => {
    if (!gl) throw new Error("No WebGL2 context");
    const t = gl.createTexture();
    if (!t) throw new Error("Failed to create texture");
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR
    );
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    return t;
  };

  const imagem = (src: string) =>
    new Promise<HTMLImageElement>((ok, er) => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = er;
      i.src = src;
    });

  const tela2d = (
    w: number,
    h: number
  ): [HTMLCanvasElement, CanvasRenderingContext2D] => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d", { willReadFrequently: true });
    if (!x) throw new Error("2D context unavailable");
    return [c, x];
  };

  function glifos() {
    const [c, x] = tela2d(256, 128);
    x.fillStyle = "#000";
    x.fillRect(0, 0, 256, 128);
    x.fillStyle = "#fff";
    const Z = [
      "01110",
      "11011",
      "11011",
      "11011",
      "11011",
      "11011",
      "01110",
    ];
    const U = [
      "00110",
      "01110",
      "11110",
      "00110",
      "00110",
      "00110",
      "11111",
    ];
    [Z, U].forEach((g, k) =>
      g.forEach((l, j) =>
        [...l].forEach(
          (b, i) => b === "1" && x.fillRect(k * 128 + 24 + i * 16, 8 + j * 16, 16, 16)
        )
      )
    );
    return textura(c, true);
  }

  function nome() {
    if (!gl || !cv) return;
    const s = Math.min(1, 2400 / Math.max(1, cv.width));
    const w = Math.max(2, Math.round(cv.width * s));
    const h = Math.max(2, Math.round(cv.height * s));
    const [c, x] = tela2d(w, h);
    x.fillStyle = "#000";
    x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = "lighter";
    x.textBaseline = "alphabetic";
    const por = (
      txt: string,
      cor: string,
      x0: number,
      x1: number,
      base: number,
      alt: number
    ) => {
      x.font = '400 420px "Bebas Neue", "Inter", sans-serif';
      const m = x.measureText(txt);
      const mw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      const targetW = (x1 - x0) * w;
      const targetH = alt * h;
      const scaleX = targetW / mw;
      const scaleY = targetH / m.actualBoundingBoxAscent;
      x.save();
      x.translate(x0 * w, base * h);
      x.scale(scaleX, scaleY);
      x.fillStyle = cor;
      x.fillText(txt, m.actualBoundingBoxLeft, 0);
      x.restore();
    };

    if (asp > 1) {
      // Desktop / landscape tablet: Lucas's head sits directly between LUCAS and ARRUDA
      const meio = (0.102 * H * F) / asp;
      const m = 0.028;
      por("LUCAS", "#f00", m, 0.5 - meio, 0.55, 0.34);
      por("ARRUDA", "#f00", 0.5 + meio, 1 - m, 0.55, 0.34);
    } else {
      // Mobile / portrait tablet: LUCAS cleanly above hair, ARRUDA cleanly below chin
      por("LUCAS", "#f00", 0.14, 0.86, 0.195, 0.098);
      por("ARRUDA", "#0f0", 0.10, 0.90, 0.73, 0.108);
    }

    if (tex.txt) gl.deleteTexture(tex.txt);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    tex.txt = textura(c);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  }

  function computador(n: number) {
    const R = Math.random;
    const r = (a: number, b: number) => a + R() * (b - a);
    const out = new Float32Array(n * 4);
    const sw = asp * sh;
    const itens: [number, () => number[]][] = [];
    const add = (peso: number, f: () => number[]) => itens.push([peso, f]);
    const seg = (
      a: number[],
      b: number[],
      l: number,
      peso: number,
      g = 0.006
    ) =>
      add(peso, () => {
        const t = R();
        return [
          a[0] + (b[0] - a[0]) * t + r(-g, g),
          a[1] + (b[1] - a[1]) * t + r(-g, g),
          a[2] + (b[2] - a[2]) * t + r(-g, g),
          l,
        ];
      });
    const caixa = (f: number[], b: number[], l: number, k = 1) => {
      const corner = (q: number[], i: number) => [
        q[0] + [-1, 1, 1, -1][i] * q[3],
        q[1] + [1, 1, -1, -1][i] * q[4],
        q[2],
      ];
      for (let i = 0; i < 4; i++) {
        seg(corner(f, i), corner(f, (i + 1) % 4), l, 2.2 * k);
        seg(corner(b, i), corner(b, (i + 1) % 4), l * 0.6, 1.2 * k);
        seg(corner(f, i), corner(b, i), l * 0.8, 1.2 * k);
        add(2.6 * k, () => {
          const t = R();
          const s = R();
          const A = corner(f, i);
          const B = corner(f, (i + 1) % 4);
          const C = corner(b, i);
          const E = corner(b, (i + 1) % 4);
          return [0, 1, 2]
            .map(
              (j) =>
                (A[j] * (1 - t) + B[j] * t) * (1 - s) +
                (C[j] * (1 - t) + E[j] * t) * s
            )
            .concat(l * 0.34);
        });
      }
    };
    const moldura = (
      x1: number,
      y1: number,
      yb: number,
      peso: number,
      l: number
    ) =>
      add(peso, () => {
        for (;;) {
          const x = r(-x1, x1);
          const y = r(-yb, y1);
          if (Math.abs(x) > sw + 0.006 || Math.abs(y) > sh + 0.006) {
            return [x, y, 0.03, l * r(0.45, 0.85)];
          }
        }
      });
    const contorno = (
      w: number,
      h: number,
      z: number,
      l: number,
      peso: number
    ) => {
      const q = [
        [-w, h, z],
        [w, h, z],
        [w, -h, z],
        [-w, -h, z],
      ];
      q.forEach((a, i) => seg(a, q[(i + 1) % 4], l, peso, 0.004));
    };

    contorno(sw + 0.006, sh + 0.006, 0.0, 1, 2.4);

    if (asp > 0.8) {
      const X = sw + 0.085;
      const Y = sh + 0.075;
      const B = sh + 0.17;
      const cy = (Y - B) / 2;
      const hh = (Y + B) / 2;
      moldura(X, Y, B, 20, 0.62);
      caixa([0, cy, 0.035, X, hh], [0, cy - 0.02, -0.22, X, hh], 0.9);
      caixa(
        [0, cy, -0.22, X * 0.86, hh * 0.86],
        [0, cy - 0.05, -0.95, X * 0.5, hh * 0.52],
        0.6
      );
      caixa(
        [0, -B - 0.05, 0.0, X * 0.34, 0.05],
        [0, -B - 0.05, -0.5, X * 0.34, 0.05],
        0.7,
        0.6
      );
      caixa(
        [0, -B - 0.13, 0.16, X * 0.6, 0.03],
        [0, -B - 0.13, -0.62, X * 0.6, 0.03],
        0.8,
        0.8
      );
      for (let i = 0; i < 3; i++) {
        seg(
          [X - 0.2 + i * 0.045, -sh - 0.09, 0.045],
          [X - 0.18 + i * 0.045, -sh - 0.09, 0.045],
          1,
          0.5,
          0.007
        );
      }
      const ky = -B - 0.17;
      const kw = X * 0.82;
      const k0 = 0.34;
      const k1 = 0.86;
      const yk = (z: number) => ky + 0.05 - (z - k0) * 0.16;
      caixa(
        [-0.06, yk(k1) - 0.025, k1, kw, 0.022],
        [-0.06, yk(k0) - 0.025, k0, kw, 0.022],
        0.7,
        0.5
      );
      for (let j = 0; j < 5; j++) {
        const cols = 15;
        for (let i = 0; i < cols; i++) {
          if (j === 4 && i > 4 && i < 10) continue;
          const x = -0.06 - kw * 0.94 + ((i + 0.5) * kw * 1.88) / cols;
          const z = k0 + 0.06 + j * 0.092;
          const s = ((kw * 0.94) / cols) * 0.76;
          add(0.3, () => {
            const bz = r(-0.032, 0.032);
            return [x + r(-s, s), yk(z + bz) + 0.022, z + bz, r(0.22, 0.5)];
          });
        }
      }
      add(2, () => {
        const z = k0 + 0.06 + 4 * 0.092 + r(-0.032, 0.032);
        return [-0.06 + r(-kw * 0.3, kw * 0.3), yk(z) + 0.022, z, 0.6];
      });
      add(1.6, () => {
        const t = r(0, 6.283);
        const q = r(0, 1.57);
        return [
          kw + 0.17 + Math.cos(t) * Math.sin(q) * 0.07,
          ky - 0.05 + Math.cos(q) * 0.055,
          0.62 + Math.sin(t) * Math.sin(q) * 0.11,
          r(0.3, 0.7),
        ];
      });
    } else {
      // Portrait mobile screen -> 3D golden smartphone
      const X = sw + 0.03;
      const Y = sh + 0.035;
      moldura(X, Y, Y, 7, 0.4);
      caixa([0, 0, 0.03, X, Y], [0, 0, -0.07, X, Y], 0.62, 1);
      add(16, () => [r(-X, X), r(-Y, Y), -0.07, 0.16]);
      add(1.2, () => {
        const t = r(0, 6.283);
        const q = r(0.03, 0.05);
        return [-X * 0.5 + Math.cos(t) * q, Y * 0.75 + Math.sin(t) * q, -0.09, 1];
      });
    }

    let soma = 0;
    const ac = itens.map((item) => (soma += item[0]));
    for (let i = 0; i < n; i++) {
      const k = R() * soma;
      let j = 0;
      while (ac[j] < k) j++;
      out.set(itens[j][1](), i * 4);
    }
    return out;
  }

  function attr(
    nomeAttr: string,
    dados: ArrayBufferView,
    n: number,
    tipo?: number,
    norm = false
  ) {
    if (!gl || !pB) return;
    const t = tipo ?? gl.FLOAT;
    if (!bufs[nomeAttr]) bufs[nomeAttr] = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, bufs[nomeAttr]);
    gl.bufferData(gl.ARRAY_BUFFER, dados, gl.STATIC_DRAW);
    const l = gl.getAttribLocation(pB.p, nomeAttr);
    if (l < 0) return;
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, n, t, norm, 0, 0);
  }

  function montar() {
    if (!gl || !pixels || !vB) return;
    const meia = Math.min(0.5, asp / (H * F) / 2 + 0.02);
    const i0 = Math.floor((0.5 - meia) * GX);
    const i1 = Math.ceil((0.5 + meia) * GX);
    const uv: number[] = [];
    const m: number[] = [];
    const c: number[] = [];
    const r: number[] = [];

    const ponto = (u: number, v: number, o: number) => {
      uv.push(u, v);
      m.push(o < 0 ? 0 : pixels!.mapa[o + 2], o < 0 ? 0 : pixels!.mapa[o], 0, 0);
      for (let q = 0; q < 3; q++) c.push(o < 0 ? 0 : pixels!.foto[o + q]);
      for (let q = 0; q < 4; q++) r.push(Math.random());
    };

    for (let j = 0; j < GY; j++) {
      for (let i = i0; i < i1; i++) {
        ponto((i + 0.5) / GX, (j + 0.5) / GY, (j * GX + i) * 4);
      }
    }
    while (uv.length < 72000) {
      ponto(Math.random() * meia * 2 + 0.5 - meia, Math.random(), -1);
    }

    N = uv.length / 2;
    gl.bindVertexArray(vB);
    attr("aUV", new Float32Array(uv), 2);
    attr("aM", new Uint8Array(m), 4, gl.UNSIGNED_BYTE, true);
    attr("aCol", new Uint8Array(c), 3, gl.UNSIGNED_BYTE, true);
    attr("aR", new Float32Array(r), 4);
    attr("aPC", computador(N), 4);
    gl.bindVertexArray(null);
  }

  function medir() {
    if (!cv) return;
    const w = cv.clientWidth;
    const h = cv.clientHeight;
    if (!w || !h) return;
    const dpr =
      Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3.7e6 / (w * h))) *
      escala;
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    asp = w / h;
    H = Math.max(1, asp / F);
    sh = asp > 0.8 ? Math.min(0.42, 0.72 / asp) : 0.58;
    if (pronto && !destroyed) {
      nome();
      montar();
    }
  }

  async function iniciar(
    canvas: HTMLCanvasElement,
    src: { foto: string; mapa: string }
  ) {
    cv = canvas;
    gl = cv.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });
    if (!gl) throw new Error("sem WebGL2");

    const [foto, mapa] = await Promise.all([
      imagem(src.foto),
      imagem(src.mapa),
      Promise.race([
        document.fonts.load('400 120px "Bebas Neue"', "LUCASRD"),
        new Promise((res) => setTimeout(res, 2500)),
      ]).catch(() => 0),
    ]);

    if (destroyed) return;

    pF = prog(FOTO_V, FOTO_F);
    pB = prog(BIT_V, BIT_F);

    const ler = (img: HTMLImageElement, w: number, h: number) => {
      const [, x] = tela2d(w, h);
      x.imageSmoothingQuality = "high";
      x.drawImage(img, 0, 0, w, h);
      return x.getImageData(0, 0, w, h).data;
    };

    pixels = { foto: ler(foto, GX, GY), mapa: ler(mapa, GX, GY) };
    tex.foto = textura(foto);
    tex.mapa = textura(mapa);
    tex.gl = glifos();
    tex.calor = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex.calor);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, GX, GY);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);

    vF = gl.createVertexArray();
    gl.bindVertexArray(vF);
    const b = gl.createBuffer();
    bufs._quad = b;
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const l = gl.getAttribLocation(pF.p, "a");
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);

    vB = gl.createVertexArray();
    pronto = true;
    medir();
  }

  // Interactive cursor heat-map trail (pixelates & decodes into golden bits under mouse)
  const calor = new Float32Array(GX * GY);
  const calor8 = new Uint8Array(GX * GY);
  const ruido = calor.map((_, i) => {
    const n =
      Math.sin(((i % GX) / 3 | 0) * 127.1 + ((i / GX) / 3 | 0) * 311.7) * 43758.5;
    return n - Math.floor(n);
  });

  function aquecer(x0: number, y0: number, x1: number, y1: number, dt: number) {
    if (!pronto || !gl || destroyed || !tex.calor) return;
    const k = Math.exp(-dt * 1.1);
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.07) || 1;
    const un = (2 * H) / GY;
    const R = 0.25;
    for (let i = 0; i < calor.length; i++) calor[i] *= k;
    for (let s = 1; s <= n; s++) {
      const x = x0 + ((x1 - x0) * s) / n;
      const y = y0 + ((y1 - y0) * s) / n;
      const ci = ((x / (H * F)) * 0.5 + 0.5) * GX;
      const cj = (0.5 - (y / H) * 0.5) * GY;
      const rad = R / un;
      for (
        let j = Math.max(0, Math.floor(cj - rad));
        j < Math.min(GY, cj + rad);
        j++
      ) {
        for (
          let i = Math.max(0, Math.floor(ci - rad));
          i < Math.min(GX, ci + rad);
          i++
        ) {
          const q = j * GX + i;
          const d = Math.hypot(i + 0.5 - ci, j + 0.5 - cj) * un + 0.09 * ruido[q];
          const v = Math.min(1, Math.max(0, (R - d) / (R * 0.6)) * 1.3);
          if (v > calor[q]) calor[q] = v;
        }
      }
    }
    for (let i = 0; i < calor.length; i++) calor8[i] = calor[i] * 255;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex.calor);
    gl.texSubImage2D(
      gl.TEXTURE_2D,
      0,
      0,
      0,
      GX,
      GY,
      gl.RED,
      gl.UNSIGNED_BYTE,
      calor8
    );
  }

  const usar = (
    p: CompiledProgram,
    mapa: Record<string, string>,
    u: Record<string, number | number[]>
  ) => {
    if (!gl) return;
    gl.useProgram(p.p);
    let i = 0;
    for (const k in mapa) {
      const loc = p.u[k];
      const t = tex[mapa[k]];
      if (loc && t) {
        gl.activeTexture(gl.TEXTURE0 + i);
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.uniform1i(loc, i++);
      }
    }
    for (const k in u) {
      const loc = p.u[k];
      if (!loc) continue;
      const val = u[k];
      if (Array.isArray(val)) {
        if (val.length === 2) gl.uniform2f(loc, val[0], val[1]);
        else if (val.length === 3) gl.uniform3f(loc, val[0], val[1], val[2]);
      } else {
        gl.uniform1f(loc, val);
      }
    }
  };

  function desenhar(e: GoldenSceneUniforms) {
    if (!pronto || !gl || !cv || !pF || !pB || destroyed) return;
    const u: Record<string, number | number[]> = {
      ...e,
      uAsp: asp,
      uH: H,
      uRes: [cv.width, cv.height],
    };
    gl.viewport(0, 0, cv.width, cv.height);
    gl.clearColor(0.035, 0.033, 0.038, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.disable(gl.BLEND);
    if (e.uWave < 1 && !e.uWall) {
      gl.bindVertexArray(vF);
      usar(
        pF,
        { uFoto: "foto", uMapa: "mapa", uTxt: "txt", uGl: "gl", uCalor: "calor" },
        u
      );
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (e.uWave > 0 || e.uWall) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.bindVertexArray(vB);
      usar(pB, { uTxt: "txt", uGl: "gl", uMapa: "mapa" }, u);
      gl.drawArrays(gl.POINTS, 0, N);
    }
  }

  function aliviar() {
    if (!cv || escala < 0.55) return false;
    escala *= 0.8;
    cv.width = Math.round(cv.width * 0.8);
    cv.height = Math.round(cv.height * 0.8);
    return true;
  }

  function destruir() {
    destroyed = true;
    pronto = false;
    if (!gl) return;
    Object.values(tex).forEach((t) => t && gl!.deleteTexture(t));
    Object.values(bufs).forEach((b) => b && gl!.deleteBuffer(b));
    if (vF) gl.deleteVertexArray(vF);
    if (vB) gl.deleteVertexArray(vB);
    if (pF) gl.deleteProgram(pF.p);
    if (pB) gl.deleteProgram(pB.p);
  }

  return {
    D,
    get asp() {
      return asp;
    },
    get sh() {
      return sh;
    },
    iniciar,
    medir,
    aquecer,
    desenhar,
    aliviar,
    destruir,
  };
}
