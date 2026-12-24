import { surfaceProgram } from "./grid";

// Integral along the lens radius. The red and blue samples travel at
// different speeds, stretching bright edges as the camera passes the gutter.
const fragment = `
precision highp float;
uniform sampler2D sheet;
uniform float progress, aspect, initial, anchorX, anchorY;
varying vec2 uv;
vec3 shot(vec2 q){
  vec3 paper=vec3(.961,.961,.969);
  vec3 sampleColor=texture2D(sheet,clamp(q,0.,1.)).rgb;
  if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)return paper;
  return sampleColor;
}
void main(){
  vec2 p=uv-.5;
  float drive=smoothstep(0.,.8,progress);
  float pinch=smoothstep(.16,.85,progress);
  float close=smoothstep(.69,.99,progress);
  vec2 delta=p*vec2(1.,1.6/aspect);
  float r=length(delta);
  vec2 center=mix(vec2(anchorX,anchorY),vec2(.246,.49),drive);
  vec2 dir=delta*mix(initial,.53,drive)/(1.+pinch*8.*r*r);
  float strength=smoothstep(.05,.52,r)*smoothstep(.0,.65,progress);
  vec3 sum=vec3(0.);
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  for(int i=0;i<14;i++){
    float f=(float(i)+noise)/14.;
    vec2 d=dir*(1.-strength*f*.56);
    vec2 c=dir*strength*.19;
    sum+=vec3(shot(center+d+c).r,shot(center+d).g,shot(center+d-c).b);
  }
  vec3 color=sum/14.;
  float seam=p.x/(.038+1.15*p.y*p.y);
  vec3 silver=vec3(.77)+.15*cos(seam*3.8)+.06*sin(seam*8.5);
  silver+=vec3(.31,.16,-.12)*exp(-pow(abs(seam-.95)*5.,2.));
  silver+=vec3(-.15,.11,.25)*exp(-pow(abs(seam+1.06)*6.,2.));
  silver=mix(silver,vec3(.961,.961,.969),smoothstep(.93,1.35,abs(seam)));
  gl_FragColor=vec4(mix(color,silver,close),1.);
}`;
export function lens(canvas, photos, reel) {
  let pipeline,
    sheet,
    ctx,
    failed = false;
  function paint(t, w, h, cx, cy, width) {
    if (failed || !photos.every((img) => img.naturalWidth)) return;
    if (!pipeline)
      try {
        pipeline = surfaceProgram(canvas, fragment, [
          "progress",
          "aspect",
          "initial",
          "anchorX",
          "anchorY",
        ]);
        sheet = document.createElement("canvas");
        sheet.width = 1600;
        sheet.height = 1000;
        ctx = sheet.getContext("2d");
        ctx.fillStyle = "#eae9ed";
        ctx.fillRect(0, 0, 1600, 1000);
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, 336, 1000);
        ctx.fillRect(0, 0, 1600, 67);
        ctx.fillRect(0, 800, 1600, 200);
        ctx.fillRect(1216, 0, 384, 1000);
        const text = (s, x, y, sz = 17) => {
          ctx.fillStyle = "#262628";
          ctx.font = "500 " + sz + "px InterTight, sans-serif";
          ctx.fillText(s, x, y);
        };
        const logo = document.querySelector(".toolbar strong img");
        if (logo?.naturalWidth) ctx.drawImage(logo, 18, 19, 137, 28.64);
        text("⌄　　 Autumn collection", 180, 44, 22);
        text("Looks　　 Media　　 Folders", 25, 113);
        text("Collection", 20, 173, 25);
        text("⌕   Find a look", 31, 227);
        text("All　　 Launch　 Studio　 Detail", 20, 272);
        for (let i = 0; i < 6; i++) {
          const x = 18 + (i % 2) * 155,
            y = 309 + Math.floor(i / 2) * 226;
          ctx.fillStyle = "black";
          ctx.beginPath();
          ctx.roundRect(x, y, 143, 187, 10);
          ctx.fill();
          ctx.drawImage(photos[(i + 2) % 9], x + 23, y + 23, 97, 140);
          text("Look 0" + (i + 1), x, y + 210);
        }
        text(
          "Ⅰ◁　　 ‹　　 ▶　　 ›　　　 00:00　 /　 12.00　　　　　 ✂　　 ◫　　 + Look",
          506,
          858,
        );
        for (let i = 0; i < 25; i++)
          ctx.drawImage(photos[i % 9], 350 + i * 34, 914, 33, 64);
      } catch {
        failed = true;
        return;
      }
    const { gl, params } = pipeline;
    ctx.drawImage(reel, 507, 74, 538, 717);
    const res = Math.min(1400, w);
    if (canvas.width !== res || canvas.height !== Math.round((res * h) / w)) {
      canvas.width = res;
      canvas.height = Math.round((res * h) / w);
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
    [
      (t - 35.62) / 1.18,
      w / h,
      w / width,
      0.5 + (w / 2 - cx) / width,
      0.5 + ((h / 2 - cy) * 1.6) / width,
    ].forEach((v, i) => gl.uniform1f(params[i], v));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  }
  paint.destroy = () => pipeline?.destroy();
  return paint;
}
