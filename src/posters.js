import { surfaceProgram } from "./grid";

// Both poster fields use the same screen-space wake. The mesh bends locally,
// so a single corner can lift without moving the other side of the poster.
const vertex = `
attribute vec2 vertex;
uniform vec4 frame, view;
uniform vec3 across, down;
uniform vec4 path[12];
uniform float radius;
varying vec2 local, flow;
void main(){
  local=vertex*.76;
  vec3 p=(across*local.x+down*local.y*1.4153)*frame.z;
  float depth=1.-p.z/view.w;
  vec2 pos=frame.xy+p.xy/depth;
  flow=vec2(0.);
  if(radius>0.){
    vec2 force=vec2(0.);
    float weight=0.;
    for(int i=0;i<12;i++){
      vec2 d=(pos+vec2(0.,view.z)-path[i].xy)/radius;
      float k=max(0.,1.-dot(d,d));
      vec2 v=path[i].zw;
      float speed=length(v);
      force+=k*k*(v+.82*d*speed);
      weight+=k*k*speed;
    }
    vec2 drift=force/(1.+weight);
    pos+=drift*radius*.27;
    flow=vec2(dot(drift,across.xy),dot(drift,down.xy)/1.4153)
         *min(.77,radius*.47/frame.z);
  }
  gl_Position=vec4((pos/view.xy*vec2(2.,-2.)+vec2(-1.,1.))*depth,0.,depth);
}`;
const fragment = `
precision highp float;
uniform sampler2D art;
uniform vec4 frame, trail;
uniform float corner;
varying vec2 local, flow;
vec4 sampleCard(vec2 p){
  vec2 d=abs(p)-.5+corner;
  float sdf=length(max(d,0.))+min(max(d.x,d.y),0.)-corner;
  float aa=clamp(.75/frame.z,.001,.014);
  float coverage=1.-smoothstep(-aa,aa,sdf);
  vec2 uv=(trail.xy+.5+clamp(p,-.497,.497))/4.;
  return vec4(texture2D(art,uv).rgb,1.)*coverage;
}
void main(){
  float radial=dot(local,normalize(trail.zw+vec2(.0001)));
  float edge=smoothstep(.105,.55,abs(radial))*(radial<0.?.65:1.);
  vec2 v=trail.zw*edge+flow;
  vec4 c;
  if(length(v)<.003)c=sampleCard(local);
  else{
    c=vec4(0.);
    float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
    for(int i=0;i<12;i++){
      float a=(float(i)+jitter)/12.-.5;
      c+=sampleCard(local-v*a)*vec4(1.+a*2.,1.,1.-a*2.,1.);
    }
    c/=12.;
  }
  if(c.a<.002)discard;
  gl_FragColor=vec4(c.rgb/c.a,c.a*frame.w);
}`;

// A continuous strip with degenerate triangles between rows.
function mesh(cols, rows) {
  const vertices = [];
  for (let y = 0; y < rows; y++) {
    const top = (2 * y) / rows - 1,
      bottom = (2 * (y + 1)) / rows - 1;
    if (y) vertices.push(1, top, -1, top);
    for (let x = 0; x <= cols; x++) {
      const u = (2 * x) / cols - 1;
      vertices.push(u, top, u, bottom);
    }
  }
  return vertices;
}

function makeRenderer(canvas, images) {
  const vertices = mesh(16, 22);
  const surface = surfaceProgram(
    canvas,
    fragment,
    ["frame", "across", "down", "view", "trail", "path[0]", "radius", "corner"],
    vertex,
    vertices,
  );
  const {
    gl,
    params: [frame, across, down, view, trail, path, radius, corner],
  } = surface;
  const atlas = document.createElement("canvas");
  atlas.width = 1440;
  atlas.height = 2036;
  const ctx = atlas.getContext("2d");
  images.forEach((img, i) =>
    ctx.drawImage(img, (i % 4) * 360, Math.floor(i / 4) * 509, 360, 509),
  );
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(245 / 255, 245 / 255, 247 / 255, 1);
  return {
    destroy: surface.destroy,
    paint(w, h, poses, wake, top, round, amount) {
      if (gl.isContextLost()) return false;
      const density = Math.min(
        2304 / Math.max(w, h),
        window.devicePixelRatio || 1,
        1.75,
      );
      if (
        canvas.width !== Math.round(w * density) ||
        canvas.height !== Math.round(h * density)
      ) {
        canvas.width = Math.round(w * density);
        canvas.height = Math.round(h * density);
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(radius, wake?.active ? wake.radius * amount : 0);
      if (wake?.active) gl.uniform4fv(path, wake.samples);
      gl.uniform1f(corner, round);
      poses.forEach(
        (
          {
            x,
            y,
            width,
            a,
            b,
            rx = 0,
            ry = 0,
            picture,
            opacity = 1,
            angles,
            perspective,
          },
          i,
        ) => {
          if (
            x < -width * 1.6 ||
            x > w + width * 1.6 ||
            y < -width * 1.6 ||
            y > h + width * 1.6
          )
            return;
          gl.uniform4f(frame, x, y, width, opacity);
          gl.uniform4f(view, w, h, top, perspective ?? width * 3.6);
          if (angles) {
            // CSS order is rotateX, rotateY, rotateZ. Pass the projected
            // horizontal and vertical axes to the shader.
            const [u, v, r] = angles,
              sx = Math.sin(u),
              cx = Math.cos(u),
              sy = Math.sin(v),
              cy = Math.cos(v),
              sz = Math.sin(r),
              cz = Math.cos(r);
            gl.uniform3f(
              across,
              cy * cz,
              cx * sz + sx * sy * cz,
              sx * sz - cx * sy * cz,
            );
            gl.uniform3f(
              down,
              -cy * sz,
              cx * cz - sx * sy * sz,
              sx * cz + cx * sy * sz,
            );
          } else {
            gl.uniform3f(across, Math.cos(a), Math.sin(a), 0);
            gl.uniform3f(
              down,
              -Math.sin(a) * Math.cos(b),
              Math.cos(a) * Math.cos(b),
              Math.sin(b),
            );
          }
          const id = picture ?? i;
          gl.uniform4f(trail, id % 4, Math.floor(id / 4), rx, ry);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, vertices.length / 2);
        },
      );
      return true;
    },
  };
}

export function posterField(field, images) {
  const canvas = field.querySelector("canvas");
  let renderer,
    failed = false;
  return {
    paint(w, h, poses, wake, top = 0, round = 0, amount = 1) {
      if (!renderer && !failed && images.every((img) => img.naturalWidth)) {
        try {
          renderer = makeRenderer(canvas, images);
        } catch {
          failed = true;
        }
      }
      const ready =
        renderer?.paint(w, h, poses, wake, top, round, amount) ?? false;
      field.classList.toggle("accelerated", ready);
      return ready;
    },
    destroy() {
      renderer?.destroy();
      field.classList.remove("accelerated");
    },
  };
}
