import { SLAB_COUNT } from "./sliceLetters";

export const glassShader = {
    vertex: `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`,

    fragment: `#version 300 es
precision highp float;
#define N ${SLAB_COUNT}
uniform vec4 C[N], R[N]; uniform float G[N]; uniform vec2 res, jit;
out vec4 o;
const float H=.036, IOR=1.5;
float rowY(int k){ return -1.+(float(k)+.5)*2./float(N); }
float row(vec3 p,int k){
  float d=1e3, g=G[k];
  for(int i=0;i<4;i++){
    float rx=R[k][i]*g; if(rx<.002) continue;
    float rz=min(.3,R[k][i]+.07)*g;
    vec2 q=vec2((p.x-C[k][i])/rx, p.z/rz);
    d=min(d,(length(q)-1.)*min(rx,rz));
  }
  return max(d, abs(p.y-rowY(k))-H);
}
float map(vec3 p,out int id){
  // Middle leaning forward, tips slightly dropped: the curve approved by the owner.
  float x2=min(p.x*p.x,3.4);
  p.y+=.05*x2-.06;
  p.z-=.3*(1.-x2/1.7);
  float f=(p.y+1.)*float(N)/2.-.5;
  int a=int(clamp(floor(f),0.,float(N-1))), b=min(a+1,N-1);
  float da=row(p,a), db=row(p,b);
  id = da<db?a:b; return min(da,db);
}
vec3 normal(vec3 p){
  int i; const vec2 e=vec2(1,-1)*.0025;
  return normalize(e.xyy*map(p+e.xyy,i)+e.yyx*map(p+e.yyx,i)+e.yxy*map(p+e.yxy,i)+e.xxx*map(p+e.xxx,i));
}
vec3 tint(int k){ return mix(vec3(.353,.961,.784), vec3(.784,.961,.353), float(k)/float(N-1)); }
vec3 env(vec3 ro,vec3 rd){
  vec3 base=vec3(.055);
  if(rd.z<0.){
    vec3 h=ro+rd*((-2.2-ro.z)/rd.z);
    vec2 q=abs(h.xy-vec2(0.,.55))-vec2(1.9,1.2);
    float d=length(max(q,0.))+min(max(q.x,q.y),0.);
    float lit=1.-smoothstep(-.35,.45,d);
    vec3 card=mix(vec3(.91,.91,.878), vec3(.62,.66,.56), clamp(length((h.xy-vec2(0.,.7))*vec2(.4,.6)),0.,1.));
    return mix(base,card,lit);
  }
  float strip=smoothstep(.55,.95,rd.y)*.8 + smoothstep(.75,.98,rd.x)*.35;
  return base+vec3(.9,.95,.8)*strip;
}
bool march(inout vec3 p,vec3 d,float s,out int id){
  float t=0.;
  for(int i=0;i<120;i++){
    float h=map(p+d*t,id)*s;
    if(h<.0008){ p+=d*t; return true; }
    t+=max(h*.7,.0015); if(t>9.) break;
  }
  return false;
}
void main(){
  vec2 uv=(gl_FragCoord.xy+jit-.5*res)/res.x;
  float el=-.4, yaw=-.16;
  vec3 f=normalize(vec3(sin(yaw)*cos(el), -sin(el), -cos(yaw)*cos(el)));
  vec3 rt=normalize(cross(f,vec3(0,1,0))), up=cross(rt,f);
  vec3 p=-f*7.;
  vec3 d=normalize(f*7.+(rt*uv.x+up*uv.y)*4.6);
  vec3 col=vec3(0), T=vec3(1); float s=1.; int id=0; bool done=false;
  vec3 bg=env(p,d);
  for(int b=0;b<10;b++){
    vec3 q=p;
    if(!march(q,d,s,id)) break;
    if(s<0.) T*=exp(-(1.-tint(id))*distance(p,q)*2.0);
    vec3 n=normal(q)*s;
    float eta=s>0.?1./IOR:IOR;
    float c=clamp(-dot(d,n),0.,1.);
    float k=1.-eta*eta*(1.-c*c);
    if(k<0.){ d=reflect(d,n); p=q+n*.004; continue; }
    float ct=sqrt(k);
    float rs=(eta*c-ct)/(eta*c+ct), rp=(c-eta*ct)/(c+eta*ct);
    float F=.5*(rs*rs+rp*rp);
    if(s>0.){ col+=T*(F*env(q,reflect(d,n))+tint(id)*.11); T*=mix(vec3(1),tint(id),.14); }
    T*=1.-F;
    d=refract(d,n,eta); p=q-n*.004; s=-s;
  }
  o=vec4(col+T*env(p,d),1.);
}`,
};
