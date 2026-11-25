import { MODULE_TYPE as l, defineModule as d, SUPPORT_LIFE_CYCLE as f } from "@vis-three/tdcm";
import { getObjectConfig as s, defineObjectModel as u, ObjectRule as h } from "@vis-three/module-object";
import { Reflector as p } from "three/examples/jsm/objects/Reflector.js";
import { Points as y, Color as m, BufferAttribute as c, ShaderMaterial as v, AdditiveBlending as R, Vector3 as g } from "three";
import { Water as x } from "three/examples/jsm/objects/Water.js";
const C = function() {
  return Object.assign(s(), {
    geometry: "",
    color: "rgb(127, 127, 127)",
    textureWidth: 0,
    textureHeight: 0,
    clipBias: 0,
    multisample: 4
  });
}, M = function() {
  return Object.assign(s(), {
    range: {
      top: 100,
      bottom: -100,
      left: -100,
      right: 100,
      front: 100,
      back: -100
    },
    amount: 200,
    size: 1,
    alphaMap: "",
    opacity: 1,
    flicker: !0,
    time: 0,
    floatRange: 5,
    refColor: "rgb(255, 255, 255)",
    colorRange: 0.5
  });
}, b = function() {
  return Object.assign(s(), {
    geometry: "",
    textureWidth: 512,
    textureHeight: 512,
    waterNormals: "",
    waterColor: "rgb(127, 127, 127)",
    sunColor: "rgb(255, 255, 255)",
    sunDirection: { x: 0.70707, y: 0.70707, z: 0 },
    size: 1,
    alpha: 1,
    time: 0,
    distortionScale: 20,
    eye: {
      x: 0,
      y: 0,
      z: 0
    },
    fog: !1
  });
}, w = u((a) => ({
  type: "Reflector",
  config: C,
  shared: {
    setSize(e, t, o) {
      e.getRenderTarget().setSize(
        t.textureHeight || o.dom.offsetWidth * window.devicePixelRatio,
        t.textureWidth || o.dom.offsetHeight * window.devicePixelRatio
      );
    }
  },
  commands: {
    set: {
      textureHeight({ model: e, target: t, config: o, engine: r }) {
        e.setSize(t, o, r);
      },
      textureWidth({ model: e, target: t, config: o, engine: r }) {
        e.setSize(t, o, r);
      },
      geometry(e) {
        e.target.geometry = e.engine.getObjectFromModule(
          l.GEOMETRY,
          e.value
        );
      }
    }
  },
  create({ model: e, config: t, engine: o }) {
    const r = new p(
      o.getObjectFromModule(l.GEOMETRY, t.geometry),
      {
        color: t.color,
        clipBias: t.clipBias,
        textureHeight: t.textureHeight || o.dom.offsetWidth * window.devicePixelRatio,
        textureWidth: t.textureWidth || o.dom.offsetHeight * window.devicePixelRatio,
        multisample: t.multisample
      }
    );
    return a.create({
      model: e,
      target: r,
      config: t,
      engine: o,
      filter: { geometry: !0, clipBias: !0, color: !0 }
    }), r;
  },
  dispose({ target: e }) {
    e.geometry = void 0, e.dispose(), a.dispose({ target: e });
  }
})), z = `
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
`, O = `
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
`;
class S extends v {
  constructor(e) {
    super(), this.uniforms = {
      flicker: { value: e.flicker || !1 },
      time: { value: e.time || 0 },
      alphaMap: { value: e.alphaMap || null },
      size: { value: e.size || 1 },
      opacity: { value: e.opacity || 1 },
      floatRange: { value: e.floatRange || 5 },
      useAlphaMap: { value: e.useAlphaMap || !1 }
    }, this.vertexShader = z, this.fragmentShader = O, this.vertexColors = !0, this.blending = R, this.transparent = !0;
  }
}
class E extends y {
  constructor(e) {
    super(), this.range = {
      top: 100,
      bottom: -100,
      left: -100,
      right: 100,
      front: 100,
      back: -100
    }, this.amount = 200, this.refColor = new m(1, 1, 1), this.colorRange = 1, this.raycast = () => {
    }, Object.assign(this.range, e.range), this.refColor.setHex(e.refColor.getHex()), this.colorRange = e.colorRange, this.amount = e.amount, this.resetGeometry(), this.material = new S({
      size: e.size || 1,
      alphaMap: e.alphaMap || null,
      opacity: e.opacity || 1,
      flicker: e.flicker,
      floatRange: e.floatRange,
      useAlphaMap: !!e.alphaMap
    });
  }
  getRandomNum(e, t) {
    return Math.floor(Math.random() * (t - e + 1)) + e;
  }
  getRandomColor(e) {
    const t = this.refColor, o = this.colorRange;
    return this.getRandomNum(
      t[e] - t[e] * o,
      (1 - t[e]) * o + t[e]
    );
  }
  updateGeometry() {
    const e = this.range, t = this.geometry, o = this.amount, r = t.getAttribute("position"), n = t.getAttribute("color");
    for (let i = 0; i < o; i += 1)
      r.setXYZ(
        i,
        this.getRandomNum(e.left, e.right),
        this.getRandomNum(e.bottom, e.top),
        this.getRandomNum(e.back, e.front)
      ), n.setXYZ(
        i,
        this.getRandomColor("r"),
        this.getRandomColor("g"),
        this.getRandomColor("b")
      );
    r.needsUpdate = !0, n.needsUpdate = !0;
  }
  resetGeometry() {
    const e = this.range, t = this.geometry, o = this.amount, r = new Array(o * 3), n = new Array(o * 3);
    for (let i = 0; i < o * 3; i += 3)
      r[i] = this.getRandomNum(e.left, e.right), r[i + 1] = this.getRandomNum(e.bottom, e.top), r[i + 2] = this.getRandomNum(e.back, e.front), n[i] = this.getRandomColor("r"), n[i + 1] = this.getRandomColor("g"), n[i + 2] = this.getRandomColor("b");
    t.setAttribute(
      "position",
      new c(new Float32Array(r), 3)
    ), t.setAttribute(
      "color",
      new c(new Float32Array(n), 3)
    );
  }
  dispose() {
    this.geometry.dispose(), this.material.dispose(), this.removeFromParent();
  }
}
const F = u(
  (a) => ({
    type: "FloatParticle",
    config: M,
    commands: {
      set: {
        range(e) {
          Object.assign(e.target.range, e.config.range), e.target.updateGeometry();
        },
        amount(e) {
          e.target.amount = e.value, e.target.resetGeometry();
        },
        time(e) {
          e.target.material.uniforms.time.value = e.value;
        },
        flicker(e) {
          e.target.material.uniforms.flicker.value = e.value;
        },
        size(e) {
          e.target.material.uniforms.size.value = e.value;
        },
        opacity(e) {
          e.target.material.uniforms.opacity.value = e.value;
        },
        floatRange(e) {
          e.target.material.uniforms.floatRange.value = e.value;
        },
        colorRange(e) {
          e.target.colorRange = e.value, e.target.updateGeometry();
        },
        refColor(e) {
          e.target.refColor.setStyle(e.value), e.target.updateGeometry();
        },
        alphaMap(e) {
          const t = e.engine.getObjectFromModule(
            l.TEXTURE,
            e.value
          ) || null;
          e.target.material.uniforms.alphaMap.value = t, e.target.material.uniforms.useAlphaMap.value = !!t;
        }
      }
    },
    create({ model: e, config: t, engine: o }) {
      const r = new E({
        range: { ...t.range },
        amount: t.amount,
        size: t.size,
        opacity: t.opacity,
        alphaMap: o.getObjectFromModule(
          l.TEXTURE,
          t.alphaMap
        ),
        flicker: t.flicker,
        floatRange: t.floatRange,
        refColor: new m(t.refColor),
        colorRange: t.colorRange
      });
      return a.create({
        model: e,
        target: r,
        config: t,
        filter: {
          range: !0,
          amount: !0,
          size: !0,
          alphaMap: !0,
          opacity: !0,
          flicker: !0,
          floatRange: !0,
          refColor: !0,
          colorRange: !0
        },
        engine: o
      }), r;
    },
    dispose({ target: e }) {
      e.dispose();
    }
  })
), P = u((a) => ({
  type: "DeepWater",
  config: b,
  commands: {
    set: {
      geometry({ value: e, target: t, engine: o }) {
        const r = o.getObjectFromModule(
          l.GEOMETRY,
          e
        );
        if (!r) {
          console.warn(
            `DeepWater processor: can not found geometry with:${e}`
          );
          return;
        }
        t.geometry = r;
      },
      waterNormals({ value: e, target: t, engine: o }) {
        const r = o.getObjectFromModule(
          l.TEXTURE,
          e
        );
        if (!r) {
          console.warn(
            `DeepWater processor: can not found texture with:${e}`
          );
          return;
        }
        t.material.uniforms.normalSampler.value = r;
      },
      time(e) {
        e.target.material.uniforms.time.value = e.value;
      },
      size(e) {
        e.target.material.uniforms.size.value = e.value;
      },
      alpha(e) {
        e.target.material.uniforms.alpha.value = e.value;
      },
      distortionScale(e) {
        e.target.material.uniforms.distortionScale.value = e.value;
      },
      waterColor(e) {
        e.target.material.uniforms.waterColor.value.setStyle(
          e.value
        );
      },
      sunColor(e) {
        e.target.material.uniforms.waterColor.value.setStyle(
          e.value
        );
      },
      sunDirection(e) {
        e.target.material.uniforms.sunDirection.value[e.key] = e.value;
      },
      eye(e) {
        e.target.material.uniforms.eye.value[e.key] = e.value;
      }
    }
  },
  create({ model: e, config: t, engine: o }) {
    const r = new x(
      o.getObjectFromModule(
        l.GEOMETRY,
        t.geometry
      ),
      {
        textureWidth: t.textureWidth || 512,
        textureHeight: t.textureHeight || 512,
        waterNormals: o.getObjectFromModule(
          l.TEXTURE,
          t.waterNormals
        ),
        waterColor: t.waterColor,
        sunColor: t.sunColor,
        sunDirection: new g(
          t.sunDirection.x,
          t.sunDirection.y,
          t.sunDirection.z
        ),
        alpha: t.alpha,
        time: t.time,
        distortionScale: t.distortionScale,
        eye: new g(t.eye.x, t.eye.y, t.eye.z),
        fog: t.fog
      }
    );
    return a.create({
      model: e,
      target: r,
      config: t,
      filter: {
        geometry: !0,
        textureWidth: !0,
        textureHeight: !0,
        waterNormals: !0,
        waterColor: !0,
        sunColor: !0,
        sunDirection: !0,
        alpha: !0,
        time: !0,
        distortionScale: !0,
        eye: !0,
        fog: !0
      },
      engine: o
    }), r;
  },
  dispose({ target: e }) {
    e.onBeforeRender = () => {
    }, e.material.dispose(), e.geometry = null, a.dispose({ target: e });
  }
})), k = d({
  type: "effector",
  object: !0,
  rule: h,
  models: [w, F, P],
  lifeOrder: f.THREE
});
export {
  k as default
};
