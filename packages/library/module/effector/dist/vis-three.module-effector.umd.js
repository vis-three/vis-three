(function(i,l){typeof exports=="object"&&typeof module<"u"?module.exports=l(require("@vis-three/tdcm"),require("@vis-three/module-object"),require("three/examples/jsm/objects/Reflector.js"),require("three"),require("three/examples/jsm/objects/Water.js")):typeof define=="function"&&define.amd?define(["@vis-three/tdcm","@vis-three/module-object","three/examples/jsm/objects/Reflector.js","three","three/examples/jsm/objects/Water.js"],l):(i=typeof globalThis<"u"?globalThis:i||self,i["vis-three"]=i["vis-three"]||{},i["vis-three"]["module-effector"]=l(i.tdcm,i.moduleObject,i.Reflector_js,i.three,i.Water_js))})(this,function(i,l,c,n,g){"use strict";const m=function(){return Object.assign(l.getObjectConfig(),{geometry:"",color:"rgb(127, 127, 127)",textureWidth:0,textureHeight:0,clipBias:0,multisample:4})},f=function(){return Object.assign(l.getObjectConfig(),{range:{top:100,bottom:-100,left:-100,right:100,front:100,back:-100},amount:200,size:1,alphaMap:"",opacity:1,flicker:!0,time:0,floatRange:5,refColor:"rgb(255, 255, 255)",colorRange:.5})},d=function(){return Object.assign(l.getObjectConfig(),{geometry:"",textureWidth:512,textureHeight:512,waterNormals:"",waterColor:"rgb(127, 127, 127)",sunColor:"rgb(255, 255, 255)",sunDirection:{x:.70707,y:.70707,z:0},size:1,alpha:1,time:0,distortionScale:20,eye:{x:0,y:0,z:0},fog:!1})},h=l.defineObjectModel(s=>({type:"Reflector",config:m,shared:{setSize(e,t,o){e.getRenderTarget().setSize(t.textureHeight||o.dom.offsetWidth*window.devicePixelRatio,t.textureWidth||o.dom.offsetHeight*window.devicePixelRatio)}},commands:{set:{textureHeight({model:e,target:t,config:o,engine:r}){e.setSize(t,o,r)},textureWidth({model:e,target:t,config:o,engine:r}){e.setSize(t,o,r)},geometry(e){e.target.geometry=e.engine.getObjectFromModule(i.MODULE_TYPE.GEOMETRY,e.value)}}},create({model:e,config:t,engine:o}){const r=new c.Reflector(o.getObjectFromModule(i.MODULE_TYPE.GEOMETRY,t.geometry),{color:t.color,clipBias:t.clipBias,textureHeight:t.textureHeight||o.dom.offsetWidth*window.devicePixelRatio,textureWidth:t.textureWidth||o.dom.offsetHeight*window.devicePixelRatio,multisample:t.multisample});return s.create({model:e,target:r,config:t,engine:o,filter:{geometry:!0,clipBias:!0,color:!0}}),r},dispose({target:e}){e.geometry=void 0,e.dispose(),s.dispose({target:e})}})),p=`
varying vec3 vColor;
uniform bool flicker;
uniform float time;
uniform float size;
uniform float floatRange;

void main() {

  vColor = color;
  float positionX = position.x + sin(time  + color.r + position.y + color.b ) * floatRange;
  float positionY = position.y + sin(time  + color.r + color.g + color.g ) * floatRange;
  float positionZ = position.z + sin(time  + color.b + color.g + position.x ) * floatRange;

  vec4 mvPosition = modelViewMatrix * vec4( positionX, positionY, positionZ, 1.0 );

  float pointSize = size * ( 300.0 / -mvPosition.z );

  if (flicker) {
    pointSize = sin(time + position.x + color.g + color.b + position.z - position.y) * pointSize;
  }

  gl_PointSize = pointSize;

  gl_Position = projectionMatrix * mvPosition;

}
`,v=`
uniform sampler2D alphaMap;
uniform float opacity;
uniform bool useAlphaMap;
varying vec3 vColor;

void main() {

  gl_FragColor = vec4( vColor, opacity );

  if (useAlphaMap) {  
    gl_FragColor = gl_FragColor * texture2D( alphaMap, gl_PointCoord );
  }


  if (gl_FragColor.a < 0.01) {
    discard;
  }

}
`;class y extends n.ShaderMaterial{constructor(e){super(),this.uniforms={flicker:{value:e.flicker||!1},time:{value:e.time||0},alphaMap:{value:e.alphaMap||null},size:{value:e.size||1},opacity:{value:e.opacity||1},floatRange:{value:e.floatRange||5},useAlphaMap:{value:e.useAlphaMap||!1}},this.vertexShader=p,this.fragmentShader=v,this.vertexColors=!0,this.blending=n.AdditiveBlending,this.transparent=!0}}class R extends n.Points{constructor(e){super(),this.range={top:100,bottom:-100,left:-100,right:100,front:100,back:-100},this.amount=200,this.refColor=new n.Color(1,1,1),this.colorRange=1,this.raycast=()=>{},Object.assign(this.range,e.range),this.refColor.setHex(e.refColor.getHex()),this.colorRange=e.colorRange,this.amount=e.amount,this.resetGeometry(),this.material=new y({size:e.size||1,alphaMap:e.alphaMap||null,opacity:e.opacity||1,flicker:e.flicker,floatRange:e.floatRange,useAlphaMap:!!e.alphaMap})}getRandomNum(e,t){return Math.floor(Math.random()*(t-e+1))+e}getRandomColor(e){const t=this.refColor,o=this.colorRange;return this.getRandomNum(t[e]-t[e]*o,(1-t[e])*o+t[e])}updateGeometry(){const e=this.range,t=this.geometry,o=this.amount,r=t.getAttribute("position"),u=t.getAttribute("color");for(let a=0;a<o;a+=1)r.setXYZ(a,this.getRandomNum(e.left,e.right),this.getRandomNum(e.bottom,e.top),this.getRandomNum(e.back,e.front)),u.setXYZ(a,this.getRandomColor("r"),this.getRandomColor("g"),this.getRandomColor("b"));r.needsUpdate=!0,u.needsUpdate=!0}resetGeometry(){const e=this.range,t=this.geometry,o=this.amount,r=new Array(o*3),u=new Array(o*3);for(let a=0;a<o*3;a+=3)r[a]=this.getRandomNum(e.left,e.right),r[a+1]=this.getRandomNum(e.bottom,e.top),r[a+2]=this.getRandomNum(e.back,e.front),u[a]=this.getRandomColor("r"),u[a+1]=this.getRandomColor("g"),u[a+2]=this.getRandomColor("b");t.setAttribute("position",new n.BufferAttribute(new Float32Array(r),3)),t.setAttribute("color",new n.BufferAttribute(new Float32Array(u),3))}dispose(){this.geometry.dispose(),this.material.dispose(),this.removeFromParent()}}const x=l.defineObjectModel(s=>({type:"FloatParticle",config:f,commands:{set:{range(e){Object.assign(e.target.range,e.config.range),e.target.updateGeometry()},amount(e){e.target.amount=e.value,e.target.resetGeometry()},time(e){e.target.material.uniforms.time.value=e.value},flicker(e){e.target.material.uniforms.flicker.value=e.value},size(e){e.target.material.uniforms.size.value=e.value},opacity(e){e.target.material.uniforms.opacity.value=e.value},floatRange(e){e.target.material.uniforms.floatRange.value=e.value},colorRange(e){e.target.colorRange=e.value,e.target.updateGeometry()},refColor(e){e.target.refColor.setStyle(e.value),e.target.updateGeometry()},alphaMap(e){const t=e.engine.getObjectFromModule(i.MODULE_TYPE.TEXTURE,e.value)||null;e.target.material.uniforms.alphaMap.value=t,e.target.material.uniforms.useAlphaMap.value=!!t}}},create({model:e,config:t,engine:o}){const r=new R({range:{...t.range},amount:t.amount,size:t.size,opacity:t.opacity,alphaMap:o.getObjectFromModule(i.MODULE_TYPE.TEXTURE,t.alphaMap),flicker:t.flicker,floatRange:t.floatRange,refColor:new n.Color(t.refColor),colorRange:t.colorRange});return s.create({model:e,target:r,config:t,filter:{range:!0,amount:!0,size:!0,alphaMap:!0,opacity:!0,flicker:!0,floatRange:!0,refColor:!0,colorRange:!0},engine:o}),r},dispose({target:e}){e.dispose()}})),M=l.defineObjectModel(s=>({type:"DeepWater",config:d,commands:{set:{geometry({value:e,target:t,engine:o}){const r=o.getObjectFromModule(i.MODULE_TYPE.GEOMETRY,e);if(!r){console.warn(`DeepWater processor: can not found geometry with:${e}`);return}t.geometry=r},waterNormals({value:e,target:t,engine:o}){const r=o.getObjectFromModule(i.MODULE_TYPE.TEXTURE,e);if(!r){console.warn(`DeepWater processor: can not found texture with:${e}`);return}t.material.uniforms.normalSampler.value=r},time(e){e.target.material.uniforms.time.value=e.value},size(e){e.target.material.uniforms.size.value=e.value},alpha(e){e.target.material.uniforms.alpha.value=e.value},distortionScale(e){e.target.material.uniforms.distortionScale.value=e.value},waterColor(e){e.target.material.uniforms.waterColor.value.setStyle(e.value)},sunColor(e){e.target.material.uniforms.waterColor.value.setStyle(e.value)},sunDirection(e){e.target.material.uniforms.sunDirection.value[e.key]=e.value},eye(e){e.target.material.uniforms.eye.value[e.key]=e.value}}},create({model:e,config:t,engine:o}){const r=new g.Water(o.getObjectFromModule(i.MODULE_TYPE.GEOMETRY,t.geometry),{textureWidth:t.textureWidth||512,textureHeight:t.textureHeight||512,waterNormals:o.getObjectFromModule(i.MODULE_TYPE.TEXTURE,t.waterNormals),waterColor:t.waterColor,sunColor:t.sunColor,sunDirection:new n.Vector3(t.sunDirection.x,t.sunDirection.y,t.sunDirection.z),alpha:t.alpha,time:t.time,distortionScale:t.distortionScale,eye:new n.Vector3(t.eye.x,t.eye.y,t.eye.z),fog:t.fog});return s.create({model:e,target:r,config:t,filter:{geometry:!0,textureWidth:!0,textureHeight:!0,waterNormals:!0,waterColor:!0,sunColor:!0,sunDirection:!0,alpha:!0,time:!0,distortionScale:!0,eye:!0,fog:!0},engine:o}),r},dispose({target:e}){e.onBeforeRender=()=>{},e.material.dispose(),e.geometry=null,s.dispose({target:e})}}));return i.defineModule({type:"effector",object:!0,rule:l.ObjectRule,models:[h,x,M],lifeOrder:i.SUPPORT_LIFE_CYCLE.THREE})});
