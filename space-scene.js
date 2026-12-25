(() => {
  const canvas = document.getElementById('space-scene');
  const shell = document.getElementById('space-bg');
  if (!canvas || !shell) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) {
    canvas.hidden = true;
    shell.classList.add('still-only');
    return;
  }

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: true,
    powerPreference: 'low-power'
  });
  if (!gl) {
    canvas.hidden = true;
    shell.classList.add('still-only');
    return;
  }

  const vert = `
    attribute vec2 aPosition;
    void main() { gl_Position = vec4(aPosition, 0.0, 1.0); }
  `;
  const frag = `
    precision mediump float;
    uniform vec2 uResolution;
    uniform float uTime;
    uniform float uScroll;
    uniform float uAspect;

    float hash31(vec3 p) {
      p = fract(p * 0.1031);
      p += dot(p, p.yxz + 33.33);
      return fract((p.x + p.y) * p.z);
    }
    float noise3(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float n000 = hash31(i + vec3(0.0,0.0,0.0));
      float n100 = hash31(i + vec3(1.0,0.0,0.0));
      float n010 = hash31(i + vec3(0.0,1.0,0.0));
      float n110 = hash31(i + vec3(1.0,1.0,0.0));
      float n001 = hash31(i + vec3(0.0,0.0,1.0));
      float n101 = hash31(i + vec3(1.0,0.0,1.0));
      float n011 = hash31(i + vec3(0.0,1.0,1.0));
      float n111 = hash31(i + vec3(1.0,1.0,1.0));
      float a = mix(mix(n000,n100,f.x),mix(n010,n110,f.x),f.y);
      float b = mix(mix(n001,n101,f.x),mix(n011,n111,f.x),f.y);
      return mix(a,b,f.z);
    }
    float fbm(vec3 p) {
      float v = 0.0;
      float a = 0.55;
      for (int i=0; i<3; i++) {
        v += noise3(p) * a;
        p = p * 2.03 + vec3(11.7, 3.1, 7.9);
        a *= 0.48;
      }
      return v;
    }
    vec2 rot2(vec2 p, float a) {
      float c = cos(a), s = sin(a);
      return vec2(c*p.x - s*p.y, s*p.x + c*p.y);
    }
    vec3 planeLocal(vec3 ro, vec3 rd, vec3 center, vec3 normal) {
      float den = dot(rd, normal);
      if (abs(den) < 0.001) return vec3(0.0,0.0,-1.0);
      float t = dot(center-ro,normal) / den;
      if (t < 0.0) return vec3(0.0,0.0,-1.0);
      vec3 h = ro + rd*t - center;
      vec3 axisX = normalize(cross(vec3(0.0,1.0,0.0),normal));
      vec3 axisY = normalize(cross(normal,axisX));
      return vec3(dot(h,axisX), dot(h,axisY), t);
    }
    vec3 galaxy(vec3 ro, vec3 rd, float mobile) {
      vec3 center = mix(vec3(2.35,0.48,6.6), vec3(0.40,-0.48,3.7), mobile);
      vec3 normal = normalize(vec3(0.18,0.55,0.82));
      vec3 q = planeLocal(ro,rd,center,normal);
      if (q.z < 0.0) return vec3(0.0);
      float spin = uTime * 0.145 + uScroll * 0.24;
      vec2 p = rot2(q.xy, -spin);
      float r = length(p);
      float a = atan(p.y,p.x);
      float armWave = 0.5 + 0.5*cos(a*3.0 - r*7.2);
      float arm = pow(max(armWave,0.0), 12.0);
      float dust = pow(max(0.0, 0.5 + 0.5*cos(a*3.0-r*7.2+0.28)), 22.0);
      float disc = exp(-r*1.15) * (1.0-smoothstep(2.35,2.8,r)) * exp(-abs(dot(rd,normal))*0.8);
      float texture = fbm(vec3(p*2.3, 0.7));
      vec3 blue = vec3(0.18,0.56,0.95);
      vec3 violet = vec3(0.58,0.24,0.92);
      vec3 rose = vec3(0.98,0.34,0.53);
      vec3 armColor = mix(blue,rose,0.5+0.5*sin(a*1.8+r*1.1));
      vec3 diskColor = mix(violet,blue,texture);
      vec3 outColor = disc * (diskColor*0.18 + armColor*arm*1.35);
      outColor *= 1.0 - dust*0.34;
      float core = exp(-r*5.8);
      float halo = exp(-r*1.75);
      outColor += core*vec3(1.25,0.82,0.48) + halo*vec3(0.18,0.17,0.46)*0.65;
      return outColor;
    }
    vec3 solar(vec3 ro, vec3 rd, float mobile) {
      vec3 center = mix(vec3(-0.55,-1.28,4.9), vec3(-0.27,-0.88,3.0), mobile);
      vec3 normal = normalize(vec3(0.38,0.2,0.9));
      vec3 q = planeLocal(ro,rd,center,normal);
      if (q.z < 0.0) return vec3(0.0);
      vec2 p = q.xy;
      float r = length(p);
      vec3 c = vec3(0.0);
      float sun = exp(-r*26.0);
      c += sun*vec3(1.8,1.18,0.58) + exp(-r*4.2)*vec3(0.42,0.16,0.06);
      vec3 planetCols[4];
      planetCols[0]=vec3(0.40,0.78,1.0);
      planetCols[1]=vec3(1.0,0.58,0.32);
      planetCols[2]=vec3(0.34,0.9,0.72);
      planetCols[3]=vec3(0.64,0.56,1.0);
      for (int i=0; i<4; i++) {
        float fi=float(i);
        float radius=0.36+fi*0.22;
        float tilt=fi*0.075-0.10;
        vec2 orbitP=rot2(vec2(p.x,p.y*(0.58+fi*0.055)),tilt);
        float od=abs(length(orbitP)-radius);
        float ring=(1.0-smoothstep(0.012,0.032,od));
        c += ring*vec3(0.35,0.62,0.9)*(0.28-fi*0.025);
        float a=uTime*(0.55+fi*0.23)+fi*1.53+uScroll*0.5;
        vec2 planetP=rot2(vec2(cos(a)*radius,sin(a)*radius*(0.58+fi*0.055)),tilt);
        float pd=length(p-planetP);
        float body=1.0-smoothstep(0.024,0.052,pd);
        float glow=exp(-pd*90.0)*0.7;
        c += planetCols[i]*(body*1.15+glow);
      }
      return c;
    }
    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5*uResolution) / uResolution.y;
      float mobile = 1.0 - smoothstep(0.55,0.85,uAspect);
      vec2 cam = vec2(0.12*sin(uTime*0.10),0.10*cos(uTime*0.08)) + vec2(uScroll*0.60,-uScroll*0.72);
      vec3 ro = vec3(cam,0.0);
      vec3 rd = normalize(vec3(uv*1.7,1.15));

      vec3 color = vec3(0.006,0.009,0.022);
      vec3 np = ro + rd*5.5;
      np += vec3(1.1,0.8,0.3)*uScroll;
      float n1 = fbm(np*0.72 + vec3(0.0,uTime*0.012,uTime*0.004));
      float n2 = fbm(np*1.55 + vec3(uTime*0.008,0.0,1.7));
      float n3 = fbm(np*2.6 + vec3(2.3,uTime*0.006,0.0));
      vec2 cloudCenter = mix(vec2(0.34,-0.10),vec2(0.04,-0.20),mobile);
      float plume = exp(-dot((uv-cloudCenter)*vec2(1.35,1.05),(uv-cloudCenter)*vec2(1.35,1.05)));
      float cloud = smoothstep(0.25,0.73,n1*0.54+n2*0.31+n3*0.15+plume*0.22);
      float wisps = smoothstep(0.42,0.82,n2*0.72+n3*0.28);
      vec3 nebA = mix(vec3(0.02,0.23,0.43),vec3(0.20,0.48,0.83),0.5+0.5*sin(n1*8.0+uTime*0.03));
      vec3 nebB = mix(vec3(0.27,0.07,0.46),vec3(0.82,0.18,0.43),0.5+0.5*sin(n2*9.0+uv.x*3.0));
      vec3 nebColor = mix(nebA,nebB,0.42+0.35*sin(n3*5.0+uTime*0.02));
      color += nebColor*cloud*plume*0.92 + nebB*wisps*plume*0.22;
      float vignette = smoothstep(1.3,0.08,length(uv*vec2(0.72,0.9)));
      color = mix(color,vec3(0.003,0.005,0.015),0.28*(1.0-vignette));
      color += galaxy(ro,rd,mobile);
      color += solar(ro,rd,mobile);
      float horizon = 0.5+0.5*sin(uv.y*2.0+uTime*0.018);
      color += vec3(0.014,0.035,0.075)*smoothstep(0.1,0.7,n1)*horizon*0.35;
      gl_FragColor = vec4(color,1.0);
    }
  `;
  const starVert = `
    attribute vec3 aPosition;
    attribute vec3 aColor;
    attribute float aSize;
    attribute float aPhase;
    attribute float aFlare;
    uniform float uTime;
    uniform float uScroll;
    uniform float uAspect;
    uniform float uDpr;
    varying vec3 vColor;
    varying float vAlpha;
    varying float vFlare;
    void main() {
      float z=mod(aPosition.z-uTime*(2.6+aPhase*6.5)-uScroll*24.0,174.0)+5.0;
      float camX=0.12*sin(uTime*0.10)+uScroll*0.60;
      float camY=0.10*cos(uTime*0.08)-uScroll*0.72;
      float aspect=max(uAspect,0.35);
      float x=aPosition.x*z*0.72*aspect-camX;
      float y=aPosition.y*z*0.72-camY;
      gl_Position=vec4(x/(z*0.72*aspect),y/(z*0.72),0.0,1.0);
      gl_PointSize=clamp(aSize*(28.0/z)*uDpr,1.0,8.0);
      vColor=aColor;
      vAlpha=(0.16+0.58*aSize/2.3)*(0.55+0.45*sin(uTime*(0.55+aPhase)+aPhase*6.28));
      vFlare=aFlare;
    }
  `;
  const starFrag = `
    precision mediump float;
    varying vec3 vColor;
    varying float vAlpha;
    varying float vFlare;
    void main() {
      vec2 p=gl_PointCoord-0.5;
      float d=length(p);
      float core=exp(-d*d*74.0);
      float halo=exp(-d*d*18.0)*0.38;
      float crossGlow=vFlare*(exp(-abs(p.x)*72.0)*exp(-abs(p.y)*8.0)+exp(-abs(p.y)*72.0)*exp(-abs(p.x)*8.0))*0.34;
      float alpha=(core+halo+crossGlow)*vAlpha;
      if(alpha<0.008) discard;
      gl_FragColor=vec4(vColor*(1.0+crossGlow*1.8),alpha);
    }
  `;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('Space shader failed:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }
  function program(vsSource, fsSource) {
    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return null;
    const p = gl.createProgram();
    gl.attachShader(p,vs); gl.attachShader(p,fs); gl.linkProgram(p);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(p,gl.LINK_STATUS)) {
      console.warn('Space program failed:', gl.getProgramInfoLog(p));
      gl.deleteProgram(p);
      return null;
    }
    return p;
  }

  const backgroundProgram = program(vert,frag);
  const starsProgram = program(starVert,starFrag);
  if (!backgroundProgram || !starsProgram) {
    canvas.hidden = true;
    shell.classList.add('still-only');
    return;
  }

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,quad);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);

  const starCount = 5200;
  const starData = new Float32Array(starCount*9);
  let seed = 7819301;
  const rand = () => { seed=(seed*16807)%2147483647; return (seed-1)/2147483646; };
  for (let i=0;i<starCount;i++) {
    const k=i*9;
    const z=5+rand()*174;
    starData[k+0]=(rand()*2-1)*0.98;
    starData[k+1]=(rand()*2-1)*0.66;
    starData[k+2]=z;
    const warm=rand();
    if(warm<0.24){starData[k+3]=1.0;starData[k+4]=0.73+rand()*0.2;starData[k+5]=0.52+rand()*0.24;}
    else if(warm<0.48){starData[k+3]=0.56+rand()*0.3;starData[k+4]=0.76+rand()*0.2;starData[k+5]=1.0;}
    else {starData[k+3]=0.76+rand()*0.24;starData[k+4]=0.82+rand()*0.18;starData[k+5]=0.96+rand()*0.04;}
    const flare=rand();
    starData[k+6]=flare>0.992?2.5:(flare>0.90?1.55:0.7+rand()*0.8);
    starData[k+7]=rand()*6.28;
    starData[k+8]=flare>0.992?1.0:0.0;
  }
  const starsBuffer=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,starsBuffer);
  gl.bufferData(gl.ARRAY_BUFFER,starData,gl.STATIC_DRAW);

  const bgLoc={pos:gl.getAttribLocation(backgroundProgram,'aPosition'),res:gl.getUniformLocation(backgroundProgram,'uResolution'),time:gl.getUniformLocation(backgroundProgram,'uTime'),scroll:gl.getUniformLocation(backgroundProgram,'uScroll'),aspect:gl.getUniformLocation(backgroundProgram,'uAspect')};
  const stLoc={pos:gl.getAttribLocation(starsProgram,'aPosition'),color:gl.getAttribLocation(starsProgram,'aColor'),size:gl.getAttribLocation(starsProgram,'aSize'),phase:gl.getAttribLocation(starsProgram,'aPhase'),flare:gl.getAttribLocation(starsProgram,'aFlare'),time:gl.getUniformLocation(starsProgram,'uTime'),scroll:gl.getUniformLocation(starsProgram,'uScroll'),aspect:gl.getUniformLocation(starsProgram,'uAspect'),dpr:gl.getUniformLocation(starsProgram,'uDpr')};
  const stride=9*4;
  let width=0,height=0,dpr=1,raf=0,last=performance.now(),time=0,scrollNow=0,scrollTarget=0;
  const resize=()=>{
    width=Math.max(1,innerWidth); height=Math.max(1,innerHeight);
    dpr=Math.min(devicePixelRatio||1,innerWidth<760?1.0:1.25);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    gl.viewport(0,0,canvas.width,canvas.height);
  };
  const onScroll=()=>{scrollTarget=Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));};
  const draw=now=>{
    raf=0;
    const dt=Math.min(0.05,Math.max(0,(now-last)/1000)); last=now; time+=dt;
    scrollNow+=(scrollTarget-scrollNow)*Math.min(1,dt*2.8);
    const aspect=width/Math.max(1,height);
    gl.disable(gl.BLEND);
    gl.useProgram(backgroundProgram);
    gl.bindBuffer(gl.ARRAY_BUFFER,quad);
    gl.enableVertexAttribArray(bgLoc.pos);
    gl.vertexAttribPointer(bgLoc.pos,2,gl.FLOAT,false,0,0);
    gl.uniform2f(bgLoc.res,canvas.width,canvas.height);
    gl.uniform1f(bgLoc.time,time);
    gl.uniform1f(bgLoc.scroll,scrollNow);
    gl.uniform1f(bgLoc.aspect,aspect);
    gl.drawArrays(gl.TRIANGLES,0,6);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
    gl.useProgram(starsProgram);
    gl.bindBuffer(gl.ARRAY_BUFFER,starsBuffer);
    gl.enableVertexAttribArray(stLoc.pos); gl.vertexAttribPointer(stLoc.pos,3,gl.FLOAT,false,stride,0);
    gl.enableVertexAttribArray(stLoc.color); gl.vertexAttribPointer(stLoc.color,3,gl.FLOAT,false,stride,12);
    gl.enableVertexAttribArray(stLoc.size); gl.vertexAttribPointer(stLoc.size,1,gl.FLOAT,false,stride,24);
    gl.enableVertexAttribArray(stLoc.phase); gl.vertexAttribPointer(stLoc.phase,1,gl.FLOAT,false,stride,28);
    gl.enableVertexAttribArray(stLoc.flare); gl.vertexAttribPointer(stLoc.flare,1,gl.FLOAT,false,stride,32);
    gl.uniform1f(stLoc.time,time); gl.uniform1f(stLoc.scroll,scrollNow); gl.uniform1f(stLoc.aspect,aspect); gl.uniform1f(stLoc.dpr,dpr);
    gl.drawArrays(gl.POINTS,0,starCount);
    gl.disable(gl.BLEND);
    if(!document.hidden) raf=requestAnimationFrame(draw);
  };
  const start=()=>{ if(document.hidden||raf)return; last=performance.now(); raf=requestAnimationFrame(draw); };
  const stop=()=>{if(raf){cancelAnimationFrame(raf);raf=0;}};
  resize(); onScroll();
  addEventListener('resize',resize,{passive:true});
  addEventListener('scroll',onScroll,{passive:true});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();stop();canvas.hidden=true;shell.classList.add('still-only');});
  shell.classList.add('webgl-ready');
  start();
})();
