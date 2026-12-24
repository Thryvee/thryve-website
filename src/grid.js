// The nine pictures form a single texture. The same column offsets drive
// the HTML version and the shader so switching renderers preserves the crop.
const vert = `
attribute vec2 vertex;
varying vec2 uv;
void main(){
 gl_Position=vec4(vertex,0.,1.);
 uv=vertex*vec2(.5,-.5)+.5;
}`;
const frag = `
precision highp float;
uniform sampler2D atlas;
uniform float pos, mode, power;
varying vec2 uv;
vec3 photo(vec2 p){
 vec2 q=p*3.;
 q.y -= (mod(floor(q.x),3.)==1. ? -1.:1.)*pos;
 vec2 edge=abs(fract(q)-.5);
 vec2 tile=mod(floor(q),3.);
 vec2 st=(tile+clamp((fract(q)-.5)/.94+.5,.002,.998))/3.;
 return texture2D(atlas,st).rgb*(1.-smoothstep(.467,.471,max(edge.x,edge.y)));
}
void main(){
 vec2 p=uv-.5;
 float r=length(p*vec2(1.,1.415));
 float edge=smoothstep(.134,.53,r);
 float k=power*.5;
 vec2 d=p;
 if(mode==3.) d*=1.+k*(1.23*exp(-11.*r*r)-.47);
 if(mode==1.) d*=1.-.26*k*edge;
 vec3 c=photo(d+.5);
 if(mode!=0. && power>.001){
  float strength=k*edge*(mode==2.?.32:mode==1.?.19:.05);
  vec3 sum=vec3(0.);
  for(int i=0;i<7;i++){
    float f=float(i)/6.;
    vec2 sampleAt=.5+d*(1.-strength*f);
    vec2 spread=d*strength*.235;
    sum+=vec3(photo(sampleAt+spread).r,photo(sampleAt).g,photo(sampleAt-spread).b);
  }
  c=mix(c,sum/7.,clamp(k*edge*2.,0.,1.));
  if(mode==2.)c+=vec3(.08,.26,.58)*k*smoothstep(.33,.55,r);
  if(mode==1.)c+=vec3(1.,.46,.18)*k*(edge*.3+.5*exp(-85.*pow(abs(r-.38),2.)));
 }
 gl_FragColor=vec4(c,1.);
}`;

export function gridRenderer(canvas, photos) {
  let gl,
    params,
    failed = false;
  const fallback = canvas.parentElement;
  let surface;
  function init() {
    surface = surfaceProgram(canvas, frag, ["pos", "mode", "power"]);
    ({ gl, params } = surface);
    const sheet = document.createElement("canvas");
    sheet.width = 1440;
    sheet.height = 2037;
    const ctx = sheet.getContext("2d");
    [5, 2, 3, 6, 0, 7, 1, 4, 8].forEach((id, i) =>
      ctx.drawImage(
        photos[id],
        480 * (i % 3),
        679 * Math.floor(i / 3),
        480,
        679,
      ),
    );
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
    canvas.width = Math.min(1500, Math.max(660, innerWidth));
    canvas.height = Math.round(canvas.width * 1.415);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  function render(pos, mode, power, full) {
    canvas.style.display = "none";
    fallback.style.filter = "none";
    fallback.style.transform = "none";
    if (full < 0.22) return;
    if (!gl && !failed && photos.every((p) => p.naturalWidth))
      try {
        init();
      } catch (e) {
        failed = true;
      }
    if (!gl || failed || gl.isContextLost()) {
      const k = power * 0.5;
      fallback.style.filter =
        mode === 1
          ? "brightness(" + (1 + k) + ") saturate(1.25)"
          : mode === 2
            ? "hue-rotate(" + k * 58 + "deg) saturate(1.6)"
            : "none";
      fallback.style.transform =
        mode === 3
          ? "perspective(360px) scale(" +
            (1 + k * 0.32) +
            ") rotateY(" +
            k * 48 +
            "deg)"
          : "none";
      return;
    }
    canvas.style.display = "block";
    [pos, mode, power].forEach((v, i) => gl.uniform1f(params[i], v));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  render.destroy = () => {
    surface?.destroy();
  };
  return render;
}
export function surfaceProgram(
  canvas,
  fragment,
  names,
  vertexSource = vert,
  vertices = [-1, -1, 3, -1, -1, 3],
) {
  let gl, program, buffer, texture, params;
  gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) throw Error("WebGL unavailable");
  program = gl.createProgram();
  for (const [type, code] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);
  const attr = gl.getAttribLocation(program, "vertex");
  gl.enableVertexAttribArray(attr);
  gl.vertexAttribPointer(attr, 2, gl.FLOAT, false, 0, 0);
  params = names.map((n) => gl.getUniformLocation(program, n));
  texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  for (const v of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, v, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  return {
    gl,
    params,
    destroy() {
      if (gl) {
        gl.deleteTexture(texture);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      }
    },
  };
}
