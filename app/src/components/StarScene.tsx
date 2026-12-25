import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

/* Three depths of stars over a drifting, layered nebula. Slow on purpose:
   nothing moves faster than the eye can ignore, but the field is never still. */

const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uRatio;
  uniform float uBrightness;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.55 + 0.45 * sin(uTime * 0.4 + aPhase);
    gl_PointSize = aSize * uRatio * (170.0 / max(1.0, -mv.z)) * twinkle;
    vColor = aColor;
    vAlpha = (0.22 + 0.7 * twinkle) * uBrightness;
    gl_Position = projectionMatrix * mv;
  }
`;

const STAR_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float a = smoothstep(0.5, 0.03, d) * vAlpha;
    if (a < 0.008) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

const NEBULA_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const NEBULA_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 6; i++) {
      v += a * noise(p);
      p = rot * p * 2.03;
      a *= 0.52;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(1.0, uRes.y);
    vec2 p = (uv - vec2(0.5)) * vec2(aspect, 1.0) * 2.2;
    float t = uTime * 0.008;

    // domain warp, so the cloud folds instead of scrolling
    vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, -t * 0.7)));
    vec2 r = vec2(fbm(p + 3.4 * q + vec2(1.7, 9.2) + t * 0.6), fbm(p + 3.4 * q + vec2(8.3, 2.8) - t * 0.5));
    float n = fbm(p + 3.0 * r);

    float band = smoothstep(0.18, 0.95, n);
    float core = pow(smoothstep(0.35, 1.0, n * 0.7 + r.x * 0.5), 1.6);

    vec3 deep = vec3(0.020, 0.031, 0.078);
    vec3 blue = vec3(0.055, 0.098, 0.235);
    vec3 teal = vec3(0.047, 0.196, 0.180);
    vec3 violet = vec3(0.145, 0.075, 0.220);

    vec3 col = mix(deep, blue, band);
    col = mix(col, teal, smoothstep(0.45, 1.0, r.y) * 0.85);
    col = mix(col, violet, smoothstep(0.55, 1.0, r.x) * 0.5);
    col += vec3(0.35, 0.55, 0.50) * core * 0.22;

    // keep the centre of the page darker so type stays clean
    float centre = smoothstep(0.0, 0.62, length((uv - vec2(0.5)) * vec2(1.0, 0.9)));
    float vignette = smoothstep(1.15, 0.1, length((uv - vec2(0.5)) * vec2(0.9, 1.0)) * 1.35);

    float alpha = (0.30 + band * 0.55) * (0.35 + vignette * 0.85) * (0.35 + centre * 0.75);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
  }
`;

type Layer = {
  count: number;
  near: number;
  far: number;
  size: number;
  spin: number;
  brightness: number;
  flat: number;
};

const LAYERS: Layer[] = [
  { count: 900, near: 34, far: 64, size: 0.9, spin: 0.004, brightness: 0.55, flat: 0.85 },
  { count: 1100, near: 20, far: 38, size: 1.25, spin: 0.009, brightness: 0.85, flat: 0.7 },
  { count: 380, near: 9, far: 18, size: 2.1, spin: 0.017, brightness: 1.0, flat: 0.55 },
];

function StarLayer({ layer, ratio }: { layer: Layer; ratio: number }) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const positions = new Float32Array(layer.count * 3);
    const colors = new Float32Array(layer.count * 3);
    const sizes = new Float32Array(layer.count);
    const phases = new Float32Array(layer.count);
    const ivory = new THREE.Color('#f6f2ea');
    const green = new THREE.Color('#8ef0cc');
    const cold = new THREE.Color('#a9bde8');
    const warm = new THREE.Color('#e9c9a2');
    for (let i = 0; i < layer.count; i += 1) {
      const radius = layer.near + Math.random() * (layer.far - layer.near);
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * layer.flat;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      const roll = Math.random();
      const c = roll > 0.94 ? green : roll > 0.82 ? warm : roll > 0.6 ? cold : ivory;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
      sizes[i] = 0.5 + Math.random() * 1.5;
      phases[i] = Math.random() * Math.PI * 2;
    }
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    g.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    g.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    return g;
  }, [layer]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    if (group.current) {
      group.current.rotation.y += d * layer.spin;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03 + layer.spin * 200) * 0.05;
    }
    if (material.current) material.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={material}
          vertexShader={STAR_VERT}
          fragmentShader={STAR_FRAG}
          uniforms={{
            uTime: { value: 0 },
            uRatio: { value: ratio },
            uBrightness: { value: layer.brightness },
          }}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function Nebula() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    }),
    [],
  );
  useFrame((state) => {
    if (material.current) {
      material.current.uniforms.uTime.value = state.clock.elapsedTime;
      material.current.uniforms.uRes.value.set(state.size.width, state.size.height);
    }
  });
  return (
    <mesh renderOrder={-1} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={NEBULA_VERT}
        fragmentShader={NEBULA_FRAG}
        uniforms={uniforms}
        transparent
        depthTest={false}
        depthWrite={false}
      />
    </mesh>
  );
}

function CameraDrift() {
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    state.camera.position.x = Math.sin(t * 0.035) * 0.9;
    state.camera.position.y = Math.cos(t * 0.028) * 0.6;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

function FrameWatch({ onSlow }: { onSlow: () => void }) {
  const frames = useRef(0);
  const since = useRef(0);
  useFrame(() => {
    if (since.current === 0) since.current = performance.now();
    frames.current += 1;
    const elapsed = performance.now() - since.current;
    if (elapsed > 2800) {
      const fps = (frames.current * 1000) / elapsed;
      if (fps < 40) onSlow();
      frames.current = 0;
      since.current = performance.now();
    }
  });
  return null;
}

export default function StarScene({
  ratio,
  paused,
  onSlow,
}: {
  ratio: number;
  paused: boolean;
  onSlow: () => void;
}) {
  return (
    <Canvas
      dpr={[1, ratio]}
      camera={{ position: [0, 0, 0.1], fov: 66, near: 0.1, far: 200 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance', stencil: false }}
      frameloop={paused ? 'never' : 'always'}
    >
      <Nebula />
      {LAYERS.map((layer, i) => (
        <StarLayer key={i} layer={layer} ratio={ratio} />
      ))}
      <CameraDrift />
      <FrameWatch onSlow={onSlow} />
    </Canvas>
  );
}
