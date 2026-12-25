import { useEffect, useRef } from "react";

const vertex = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/* Domain-warped noise lit from one point. Kept dark where text sits: the left side (uDim) and the top and bottom edges. */
const fragment = `precision highp float;
uniform vec2 uSize;uniform float uTime;uniform vec2 uLight;uniform float uDim;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){s+=a*n(p);p=m*p;a*=.5;}return s;}
void main(){
  vec2 u=gl_FragCoord.xy/uSize;u.y=1.-u.y;
  float aspect=uSize.x/uSize.y;
  vec2 q=vec2(u.x*aspect,u.y),d=vec2(uTime*.055,uTime*.085);
  vec2 w=vec2(fbm(q*2.1+vec2(0.,d.y)),fbm(q*2.1+vec2(5.2,1.3)-d*.8));
  vec2 v=vec2(fbm(q*2.+w*1.7+vec2(1.7,9.2)+d),fbm(q*2.+w*1.7+vec2(8.3,2.8)-d.yx*.7));
  float s=fbm(q*1.7+v*1.55+vec2(0.,d.y*1.3));
  s=smoothstep(.31,.82,s+.16*length(v-.5));
  vec2 l=vec2(uLight.x*aspect+.1*sin(uTime*.32),uLight.y+.04*cos(uTime*.41));
  float glow=exp(-pow(length((q-l)*vec2(.82,1.)),2.)*2.6);
  float wide=exp(-pow(length((q-l)*vec2(.55,.8)),2.)*1.7);
  float b=s*(1.05*glow+.42*wide)+.05*glow;
  b*=mix(1.,mix(.3,1.,smoothstep(.12,.62,u.x)),uDim);
  b=.74*(1.-exp(-b*2.1));
  b*=(1.-.4*smoothstep(.16,.0,u.y))*(1.-.75*smoothstep(.6,1.,u.y));
  vec3 c=vec3(.043,.047,.055)+b*vec3(.62,.655,.70);
  gl_FragColor=vec4(c+(h(gl_FragCoord.xy)-.5)*.012,1.);
}`;

type SmokeProps = {
  /* Where the light sits behind the smoke, as a fraction of the box. The second value applies to tall, narrow boxes. */
  light: [x: number, y: number];
  narrowLight: [x: number, y: number];
  paused: boolean;
};

/*
 * Slow grey smoke drawn with WebGL. Decorative: it runs at about 30fps, only while on screen, and shows one still
 * frame when paused or under reduced motion. Without WebGL the CSS gradient on .smoke stays visible.
 */
export default function Smoke({ light, narrowLight, paused }: SmokeProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const time = useRef(20);
  const [lx, ly] = light;
  const [nx, ny] = narrowLight;

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uTime = uniform("uTime");
    const uSize = uniform("uSize");
    const uLight = uniform("uLight");
    const uDim = uniform("uDim");

    const draw = () => {
      gl.uniform1f(uTime, time.current);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "";
    };
    const resize = () => {
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth || !clientHeight) return;
      const scale = Math.min(0.5, 720 / Math.max(clientWidth, clientHeight)); // smoke is soft, so a small buffer is enough
      canvas.width = Math.round(clientWidth * scale);
      canvas.height = Math.round(clientHeight * scale);
      const narrow = clientWidth < 1024;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform2f(uLight, narrow ? nx : lx, narrow ? ny : ly);
      gl.uniform1f(uDim, narrow ? 0 : 1);
      draw();
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    resize();

    let frame = 0;
    let last = 0;
    const still = paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 30) return;
      time.current += Math.min(now - last, 100) / 1000;
      last = now;
      draw();
    };
    const inView = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = performance.now();
      if (entry?.isIntersecting && !still) frame = requestAnimationFrame(tick);
    });
    inView.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      inView.disconnect();
      sizes.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [lx, ly, nx, ny, paused]);

  return (
    <div aria-hidden="true" className="smoke">
      <canvas ref={ref} />
    </div>
  );
}
