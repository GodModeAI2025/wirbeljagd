import * as T from 'three';
import {PI,TAU,sin,cos,abs,min,max,sqrt,pow,floor,round,exp,atan2,hypot,clamp,mix,smooth,damp,wrap,vec,scene,camera,renderer,state,random,run,guide,finish,stats,$,setText,axes,held,flash,impact,moment,view,sound,ambience,load,store,meter,mmss} from './engine.js';
import {group,mesh,mat,loft,unlit,instances,grid,paint,clouds,world,motes,glow,shade,box,rod,disc,label,bake,orb,torus,tube,noiseMap} from './art.js';
import {rain,stormSky} from './weather.js';
import {roadMap} from './street.js';
import {sedan,pickup} from './cars.js';

const r=random(514),storm=group(),front=vec(),vehicles=[],farmhouses=[],poles=[];
const cars=[0xdead2e,0x297488,0xf2e5d7,0x775381,0x487340];
const wrapYaw=a=>atan2(sin(a),cos(a));
const reflections=[];
const time={value:0},flashLight={value:0};
let truck,player,lamp,sky,fall,viewAngle,sparks,thunder,bolts,charged;
function path(t){
  return vec(78*sin(t*.125)+21*sin(t*.22-.7)-48,0,-112+37*cos(t*.131)+11*sin(t*.183));
}
let spinning,straw,roof,haze;
function vortex(){
  const noise=noiseMap(256,72);noise.colorSpace=T.NoColorSpace;
  for(let j=0;j<3;j++){
    const m=new T.ShaderMaterial({uniforms:{dust:{value:noise},clock:time,flash:flashLight,layer:{value:j}},
      transparent:j>0,depthWrite:j===0,side:T.DoubleSide,
      vertexShader:`
        uniform float clock,layer;
        varying vec2 coord;
        varying vec3 local;
        void main(){
          float t=clock;
          float y=uv.y*165.;
          float a=uv.x*6.2831853;
          float d=8.5+uv.y*17.+pow(uv.y,3.8)*61.+layer*(2.+uv.y*6.);
          float f=a-clock*2.+y*.092;
          d+=cos(f*4.+sin(y*.17+t))*.46+sin(f*3.-y*.1)*.92;
          vec3 center=vec3(sin(y*.061+t*1.1)*min(3.,y*.15)+uv.y*5.,y-2.,cos(y*.056-t)*2.);
          local=center+vec3(sin(a)*d,0.,cos(a)*d);
          coord=vec2(uv.x,uv.y);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(local,1.);
        }`,
      fragmentShader:`
        varying vec3 local;
        varying vec2 coord;
        uniform sampler2D dust;
        uniform float clock,layer,flash;
        void main(){
          float v=coord.y;
          float shift=coord.x-clock*(.24-layer*.041)+v*.74+layer*.37;
          float a=texture2D(dust,vec2(shift*2.,v*3.-clock*.067)).r;
          float b=texture2D(dust,vec2(shift*4.+a*.36,v*7.+a*.17-clock*.13)).r;
          float c=texture2D(dust,vec2(shift*13.+a*.44,v*21.-clock*.171)).r;
          float k=.48*a+.35*b+.17*c;
          float facing=.5+.5*dot(normalize(local.xz),vec2(-.92,.38));
          float edge=pow(facing,2.);
          vec3 col=mix(vec3(.006,.005,.012),vec3(.18,.131,.213),clamp((k-.22)*1.64*edge,0.,1.));
          float coil=.5+.5*sin(v*82.+shift*18.8496+a*4.6-clock*2.);
          col*=.36+.56*coil+.11*b;
          col+=max(0.,k-.43)*vec3(.066,.059,.089)+pow(coil,5.)*c*.029;
          col=mix(col,vec3(.061,.039,.037)+.07*k,1.-smoothstep(.0,.069,v));
          col*=1.-.6*smoothstep(.35,1.,v);
          col+=flash*.18*edge;
          float opacity=layer<.5?1.:smoothstep(.34,.81,k)*(.97-layer*.14);
          if(v<.047&&k<(1.-v/.047)*.67)discard;
          gl_FragColor=vec4(col,opacity);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});
    const o=mesh(storm,grid(62,95,()=>[0,0,0]),m,0,0,0,false);o.frustumCulled=false;
  }
  haze=motes(storm,590,0x685143,7.3,{opacity:.253});
  spinning=instances(storm,new T.BoxGeometry(1,1,1),mat(0xb27b43),103,()=>{},false);
  straw=instances(storm,new T.OctahedronGeometry(1,0),mat(0x7d7c3d),291,()=>{},false);
  for(const set of [spinning,straw])set.frustumCulled=false;
  roof=group(storm);box(roof,mat(0x893537),5,.12,3);
  const wood=mat(0x9b775e);
  for(let i=0;i<5;i++)box(roof,wood,.14,.18,3.3,i*1.044-2,.14,0);
  for(let i=0;i<6;i++)box(roof,mat(0x4c4146),4.96,.058,.052,0,-.074,i*.51-1.22);
  for(const s of [-1,1])box(roof,wood,.14,.196,3.98,s*1.98,.212,.43).rotation.x=.075*s;
  rod(roof,wood,vec(-2.39,.19,-1.47),vec(2.42,.19,1.52),.091);
  bake(roof);
}
const temp=new T.Object3D();
function twirl(t){
  time.value=t;
  storm.position.copy(front);
  haze.update((p,i)=>{
    const a=3.81*i+t*(1.15+sin(i*57)*.37),radius=10+5*cos(i)+3*sin(t*3+i*.51);
    p.setXYZ(i,sin(a)*radius,2.7+2.7*cos(a*3+12*i)+1.88*sin(3*a+i),cos(a)*radius);
  });
  for(const set of [spinning,straw]){
    const wood=set===spinning;
    for(let i=0;i<set.count;i++){
      const a=i*2.39+t*(1.23+.6*sin(i)),h=wrap(i*3.1+t*5.1,wood?67:26);
      const rad=12+h*.16+6*sin(3*a+i*.91);
      temp.position.set(rad*sin(a),h,rad*cos(a));temp.rotation.set(a*3.6,a+h,3*a);
      if(wood)temp.scale.set(1.37+.7*cos(i),.11,.22);else temp.scale.set(.32,.058,.103);
      temp.updateMatrix();set.setMatrixAt(i,temp.matrix);
    }
    set.instanceMatrix.needsUpdate=true;
  }
  roof.position.set(17*cos(t*1.88),12+8*cos(t*2.22),-17*sin(t*1.88));roof.rotation.set(t*1.65,t*4.12,t*3.5);
}
function farm(){
  const dirt=noiseMap();dirt.repeat.set(20,41);
  const colors=[0x58903d,0x6c8735,0xa0ad59,0x859932];
  const field=grid(103,103,(u,v,i,j)=>[(u-.5)*760,-.026,(.5-v)*760,new T.Color(colors[(floor(i/6)+floor(j/9))%4]).multiplyScalar(r(.72,1.27))],false,true);
  mesh(scene,field,mat(0xffffff,{vertexColors:true,map:dirt,bumpMap:dirt,bumpScale:.11,emissiveMap:dirt,emissive:0x384428,emissiveIntensity:.68}),0,0,0,false);
  const stalk=grid(1,2,(u,v)=>[(u-.5)*.055*(1-v)+v*v*.18,v*.406,v*v*.21]);
  instances(scene,stalk,mat(0x809534,{side:T.DoubleSide}),63500,(o,i)=>{
    const x=r(-226,187),z=r(-252,78);
    o.position.set(x,0,z);o.rotation.y=r(-3,3);
    const road=abs(x)<4.7||abs(z+110)<3.7;
    o.scale.set(1.37,road?.015:r(.65,1.21),1.1);return new T.Color().setHSL(r(.195,.29),.43,r(.42,.82));
  },false);
  const road=roadMap({wet:true,double:true,color:'#565862',stripe:'#a79068'});road.repeat.set(1,45);
  const paving=mat(0xc5c5cf,{map:road,bumpMap:road,bumpScale:.049,roughness:.195,metalness:.167});
  const highway=mesh(scene,new T.PlaneGeometry(9.4,744),paving,0,.026,0,false);highway.rotation.x=-PI/2;
  const lane=mesh(scene,new T.PlaneGeometry(7.4,744),paving,0,.036,-110,false);lane.rotation.set(-PI/2,0,PI/2);
  const stripes=paint(120,400,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,0);
    g.addColorStop(0,'#2d210a00');g.addColorStop(.24,'#53482c61');g.addColorStop(.42,'#e1cd6359');g.addColorStop(1,'#36291a00');
    c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  const furrow=unlit(0x8c9461,{map:stripes,depthWrite:false,transparent:true,opacity:.26});
  stripes.repeat.set(63,5);
  for(const s of [-1,1]){
    const field=label(scene,furrow,249,407,s*131,.004,-65);
    field.rotation.x=-PI/2;
  }
  const post=mat(0x584739),line=mat(0x1e1a20);
  const utility=group();
  for(let z=-284;z<164;z+=26){
    poles.push(z);
    disc(utility,post,.19,11,6.54,5.51,z,8,.154);
    box(utility,post,3.1,.24,.25,6.54,10.36,z);
    for(const x of [5.12,6.4,7.85]){
      disc(utility,line,.119,.45,x,10.67,z,7);
      tube(utility,line,[vec(x,10.78,z),vec(x+.47,9.23,z+13),vec(x,10.78,z+26)],.034,4,10);
    }
  }
  bake(utility);
  const patches=random(95);
  for(let j=0;j<2;j++)instances(scene,new T.DodecahedronGeometry(1,0),mat(j?0x284537:0x37423b),186,(o,i)=>{
    const a=TAU*i/186;
    o.position.set(-19+263*cos(a),1.2,-61+226*sin(a));
    o.scale.set(patches(4,15),patches(4,18),patches(5,14));
    o.rotation.y=patches(0,6.21);
  },false);
  const barnMat=mat(0x9b3735),worn=mat(0xb7ac96),tin=mat(0x414758,{metalness:.43});
  for(const [x,z] of [[-43,3],[57,-31],[-118,-76],[-89,-182],[28,-195],[114,-121],[-151,44],[146,19],[38,97]]){
    const g=group(scene,x,0,z);farmhouses.push({x,z});
    box(g,barnMat,15,7,17,0,3.5,0);
    for(const s of [-1,1]){
      box(g,tin,9.8,.42,18.3,4*s,9,0).rotation.z=-.49*s;
      box(g,worn,.28,7.42,.28,s*7.26,3.75,8.52);
      const o=box(g,post,3.6,5.3,.21,1.825*s,2.68,8.68);
      rod(g,worn,vec(.12*s,.13,8.81),vec(3.66*s,5.23,8.81),.096);
    }
    for(let i=0;i<13;i++){
      for(const s of [-1,1])box(g,post,.075,6.86,.074,s*7.52,3.54,(i-6)*1.31);
    }
    for(const s of [-1,1]){
      box(g,worn,15.26,.224,.24,0,6.93,8.48*s);
      rod(g,worn,vec(.12*s,.13,-8.71),vec(3.66*s,5.23,-8.71),.093);
      box(g,worn,.17,6.96,.21,s*7.3,3.47,-8.53);
    }
    box(g,unlit(0xffbf80),3.24,1.51,0.12,0,4.2,-8.54);
    for(const s of [-1,1])box(g,unlit(0xffb36e),.061,1.39,3.19,s*7.58,4.3,1.77);
    const ends=new T.Shape();ends.moveTo(-8,0);ends.lineTo(8,0);ends.lineTo(0,4.14);ends.closePath();
    for(const s of [-1,1])mesh(g,new T.ShapeGeometry(ends),barnMat,0,7,s*8.46).rotation.y=s<0?PI:0;
    bake(g);
  }
}

function setup(){
  stats(['range','Abstand'],['rank','Platz'],['clock','Zeit']);
  sky=world({top:'#19183c',horizon:'#bc85ac',ambient:'#c8dffc',ground:'#948276',light:'#ffdabf',hemi:1.56,power:1.98,
    sun:[-64,35,-28],glow:0,skyPaint:stormSky,reflect:.84,fog:'#766486',density:.0062,shadow:45,map:1024,exposure:1.28});
  vortex();farm();
  fall=rain(1850,{extent:32,wind:23,opacity:.27,fall:29,length:.86});
  truck=pickup(scene);
  for(const s of [-1,1]){
    const red=shade(scene,.86,4.08,0,.065,0,.26);
    red.material.color.set(0xff341a);red.material.blending=T.AdditiveBlending;red.material.toneMapped=false;
    reflections.push({s,red});
  }
  player={model:truck.rig,i:0};vehicles.push(player);
  for(const [i,m] of cars.entries())vehicles.push({model:sedan(scene,m),i:i+1});
  lamp=new T.SpotLight(0xffedc0,87,29,.57,.46,1.42);lamp.position.set(0,1.41,-2.36);lamp.target.position.set(0,.1,-13);
  truck.rig.add(lamp,lamp.target);
  sparks=new T.PointLight(0xe4cafa,0,263,1.02);scene.add(sparks);
  bolts=group(scene);
  const flash=unlit(0xfaf5ff,{fog:false,toneMapped:false});
  let a=vec(0,131,0);
  for(let i=1;i<=27;i++){
    const b=vec(r(-5,5)+13*sin(i*.27),131-i*5,r(-6,6));
    rod(bolts,flash,a,b,.173,5);a=b;
  }
  bake(bolts);
}
function reset(){
  viewAngle=0;charged=0;thunder=2.1;front.copy(path(0));
  for(const a of vehicles)Object.assign(a,{x:a.i?(a.i%2?1:-1)*(8+4*a.i):0,z:a.i?14+a.i*5:31,v:0,angle:0,
    turn:0,side:0,air:0,height:0,roll:0,pitch:0,tumble:0,recover:0,immune:0,points:0,dist:0,travel:0,bumpX:0,bumpZ:0});
  for(const a of vehicles){
    a.dist=hypot(a.x-front.x,a.z-front.z);
    if(!a.contact){
      a.contact=a.model.children.find(o=>o.isMesh&&o.material.transparent);
      if(a.contact)scene.attach(a.contact);
    }
  }
}
function launch(a){
  a.air=.001;a.start=atan2(a.z-front.z,a.x-front.x);a.airAngle=a.angle;
  a.tumble=1.19*(a.i%2?-1:1);a.v*=.61;
  if(!a.i){impact(.39);sound(1456,81,.86,.54);sound(91,34,.91,.39,'sine');moment('abgehoben',1.33)}
}
function flight(a,dt,t){
  const u=min(1,a.air/3.57),s=sin(PI*u);
  const input=a.i?{x:-clamp(a.roll*1.73+a.tumble*.55,-1,1)*.84,y:-a.pitch}:axes();
  const ang=a.start+u*3.09+input.x*s*.054;
  const radius=14.85+14.2*u+sin(t*.72)*1.51;
  a.x=front.x+radius*cos(ang);a.z=front.z+radius*sin(ang);
  a.height=13.7*s**.87;
  a.angle=a.airAngle-u*3.8;
  a.tumble+=dt*(input.x*3.27-a.tumble*.52);
  a.roll=wrapYaw(a.roll+a.tumble*dt);
  a.pitch+=dt*(input.y*.82+.32*sin(u*TAU)-a.pitch*1.24);
  a.air+=dt;
  if(u>=1){
    const safe=abs(a.roll)<.87&&abs(a.pitch)<.73;
    a.immune=2.3;a.air=a.height=0;
    a.recover=safe?.14:2.16;a.v=safe?10:1;
    if(!a.i){moment(safe?'raeder':'ueberschlag',a.recover);impact(safe?.32:.77,.048);sound(161,23,.57,.63,'sine');sound(1800,102,.46,.71)}
  }
}
function drive(a,dt,t){
  a.immune=max(0,a.immune-dt);
  if(a.air>0){flight(a,dt,t);return}
  if(a.recover>0){
    a.recover=max(0,a.recover-dt);
    a.roll=damp(a.roll,0,3.8,dt);a.pitch=damp(a.pitch,0,3.7,dt);return;
  }
  let {x:wheel,y:gas}=axes();
  if(a.i){
    const phi=t*(.38+.011*a.i)+a.i*TAU/5;
    const target=path(t+.56);
    const spread=15+3*sin(t*.71+a.i*3.34);
    const dx=target.x-a.x+spread*cos(phi),dz=target.z-a.z+spread*sin(phi);
    const angle=wrapYaw(atan2(dx,-dz)-a.angle);
    wheel=clamp(angle*1.97,-1,1);
    const targetSpeed=min(23.5+a.i,hypot(dx,dz)*1.14+5.4)*max(.31,cos(angle));
    gas=clamp((targetSpeed-a.v)*.42,-.8,1);
  }
  const inRoad=abs(a.x)<4.7||abs(a.z+110)<3.7;
  const accel=gas>0?gas*11.83:gas<0?gas*(a.v>0?17.4:5.8):0;
  a.v=clamp((a.v+accel*dt)*exp(-dt*(inRoad?.147:.259)),-10,inRoad?39:31.26);
  a.turn=damp(a.turn,wheel,6,dt);
  a.angle+=a.turn*dt*(a.v<-.2?-1:1)*(.35+min(1,abs(a.v)/9)*1.18);
  a.travel+=a.v*dt;
  a.x+=(sin(a.angle)*a.v+a.bumpX)*dt;a.z+=(-cos(a.angle)*a.v+a.bumpZ)*dt;
  a.bumpX*=exp(-dt*3.69);a.bumpZ*=exp(-dt*3.69);
  a.roll=damp(a.roll,a.turn*.153,4.7,dt);a.pitch=damp(a.pitch,gas*.062,4.7,dt);
  for(const b of farmhouses){
    const dx=a.x-b.x,dz=a.z-b.z;
    if(abs(dx)<8.7&&abs(dz)<10){
      if(8.7-abs(dx)<10-abs(dz))a.x=b.x+Math.sign(dx||1)*8.71;else a.z=b.z+Math.sign(dz||1)*10.01;
      if(abs(a.v)>4&&!a.i){impact(.36);sound(610,58,.38,.53)}
      a.v*=-.23;a.angle+=.46;
    }
  }
  if(abs(a.x)>242||a.z< -257||a.z>127){
    a.x=clamp(a.x,-242,242);a.z=clamp(a.z,-257,127);
    a.angle=atan2(front.x-a.x,a.z-front.z);a.v*=.37;
  }
  if(hypot(a.x-front.x,a.z-front.z)<14.6&&a.immune<=0)launch(a);
}
function tick(dt,t){
  front.copy(path(t));charged=max(0,charged-dt);
  if(t>thunder){
    thunder=t+8.7+4.2*cos(t*.19);charged=.29;
    bolts.position.copy(front).add(vec(74*sin(t*4.4),0,-54));sparks.position.copy(bolts.position);sparks.position.y=35;
    sound(126,28,1.57,.79,'sine',.26);sound(320,82,1.87,.81,'noise',.24);
  }
  for(const a of vehicles)drive(a,dt,t);
  for(let i=0;i<vehicles.length;i++)for(let j=i+1;j<vehicles.length;j++){
    const a=vehicles[i],b=vehicles[j];
    if(a.height>1.3||b.height>1.3)continue;
    const dx=a.x-b.x,dz=a.z-b.z,l=hypot(dx,dz)||.01;
    if(l<3.96){
      const f=(3.96-l)*.51/l;
      a.x+=dx*f;a.z+=dz*f;b.x-=dx*f;b.z-=dz*f;
      a.bumpX+=dx/l*2;a.bumpZ+=dz/l*2;b.bumpX-=dx/l*2;b.bumpZ-=dz/l*2;
      if(!i){impact(.14);sound(523,83,.26,.17)}
    }
  }
  for(const a of vehicles){
    a.dist=hypot(a.x-front.x,a.z-front.z);
    const value=1+69*exp(-a.dist*.039);
    if(!a.air&&a.recover<=0)a.points+=dt*value;
  }
  const near=1-clamp(player.dist/135);
  ambience(495+2371*near,.37+.54*near,39+3.3*abs(player.v),player.air?.03:.117);
  if(state.frame>=10800){
    const rank=place();
    finish(rank===1,'Platz '+rank,round(player.points).toLocaleString('de-DE')+' Punkte in drei Minuten.','Spitze   ·   '+round(max(...vehicles.map(a=>a.points))).toLocaleString('de-DE')+' Punkte');
  }
}
function place(){return 1+vehicles.filter(a=>a.points>player.points).length}
function draw(dt,t){
  const p=player;
  twirl(t);
  bolts.visible=charged>.13&&charged<.18||charged>.24;
  flashLight.value=bolts.visible?1:0;
  sparks.intensity=bolts.visible?1120:0;
  sky.air.intensity=bolts.visible?2.54:1.56;
  sky.follow(p.x,0,p.z);
  for(const a of vehicles){
    a.model.position.set(a.x,a.height+.045,a.z);
    a.model.rotation.set(a.pitch,-a.angle,a.roll,'YXZ');
    const rest=Math.max(0,abs(sin(a.roll))*1.13+max(0,-cos(a.roll))*(a.i?1.44:2.08)+abs(sin(a.pitch))*1.87-.14);
    a.model.position.y+=rest*(1-smooth(0,2.4,a.height));
    if(a.contact){
      a.contact.position.set(a.x,.071,a.z);
      a.contact.rotation.set(-PI/2,-a.angle,0,'YXZ');
      a.contact.material.opacity=.78*(1-smooth(0,13,a.height));
    }
  }
  for(const {s,red} of reflections){
    red.visible=p.height<2;
    red.position.set(p.x-3.68*sin(p.angle)+s*cos(p.angle),.064,p.z+3.68*cos(p.angle)+s*sin(p.angle));
    red.rotation.set(-PI/2,-p.angle,0,'YXZ');
    red.material.opacity=(abs(p.x)<4.7||abs(p.z+110)<3.7?.46:.13)*(1-smooth(0,2,p.height));
  }
  truck.body.position.y=sin(p.travel*2.7)*.028;
  for(const tire of truck.tires)tire.rotation.x=-p.travel/.532;
  const target=atan2(front.x-p.x,p.z-front.z);
  const aimYaw=p.air?target-.48:p.angle+clamp(wrapYaw(target-p.angle),-1.08,1.08)*.43;
  viewAngle=dt?viewAngle+wrapYaw(aimYaw-viewAngle)*(1-exp(-dt*(p.air?3.9:6.4))):aimYaw;
  const title=state.phase==='intro'&&camera.aspect>1;
  const back=(p.air?11.8:8.88)+(camera.aspect<1?3.44:0),face=vec(sin(viewAngle),0,-cos(viewAngle));
  const pos=vec(p.x,p.height,p.z),at=pos.clone().addScaledVector(face,-back);
  at.y+=p.air?3.55:3.28+abs(p.v)*.018;if(title)at.x-=3.9;
  const look=pos.clone().addScaledVector(face,p.air?5.8:11);look.y+=p.air?1.83:2.93;
  if(title)look.x-=4;
  else if(state.phase==='intro')look.y-=6.5;
  view(at,look,58+abs(p.v)*.361+(p.air?6:0),dt,7,p.air?sin(t*3)*.035:p.turn*.038);
  setText('#clock',mmss(180-t));
  const points=round(p.points)+' P.';
  if(p.air){
    const roll=wrapYaw(p.roll+p.tumble*.32),level=abs(roll)<.6&&abs(p.pitch)<.55;
    const correction=abs(roll)>abs(p.pitch)?-Math.sign(roll)*PI/2:p.pitch>0?PI:0;
    guide(level?'Fluglage stabil':'Flug · Gegensteuern',level?null:correction,!level);
  }else if(p.recover>0)guide(($('#playfield').dataset.moment==='ueberschlag'?'Überschlag':'Auf Rädern')+' · '+points);
  else guide('Sturm · '+points,wrapYaw(target-p.angle),p.dist<22);
  fall(t);setText('#range',round(p.dist)+' m');setText('#rank',place()+' / 6');
}
import {race} from './rennen.js';
const duo=race({
  rule:'Wer in drei Minuten mehr Sturmpunkte sammelt, gewinnt das Duell. In beiden Prärien fahren dieselben fünf Rivalen mit.',
  read:()=>[round(player.points),player.x,player.z,player.height,player.pitch,player.angle,player.roll,round(player.dist)],
  show:v=>v[0]+' P. · '+v[7]+' m',source:()=>player.model,size:2.9,range:155,
  locate(o,[p,cx,cz,y,pitch,angle,roll]){
    o.position.set(cx,y+.045,cz);o.rotation.set(pitch,-angle,roll,'YXZ');return hypot(cx-player.x,cz-player.z);
  }
});
run({duo,id:'wirbeljagd',title:'Wirbel\njagd',over:'Prairie Hills    /    03:00',start:'Motor starten',
  text:'Sechs Wagen, drei Minuten. Halte dich dicht am Tornado. Nur am Boden sammelst du Punkte.',
  aside:'Im Flug die Neigung ausgleichen. Je gerader die Landung, desto schneller fährst du weiter.',
  controls:[['↑','Gas'],['← →','Lenken'],['↓','Bremsen und rückwärts fahren'],['Maus ziehen','Fahrtrichtung wählen']],
  phone:'Links nach oben ziehen für Gas, seitlich lenken. In der Luft gegensteuern.',
  hintDuration:3.46,mouseAxis:true,loss:'Jagd beendet',victory:'Jagd gewonnen',motor:'sawtooth',setup,reset,tick,draw});
