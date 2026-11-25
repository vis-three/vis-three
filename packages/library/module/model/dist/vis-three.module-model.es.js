import { defineModule as i, SUPPORT_LIFE_CYCLE as l } from "@vis-three/tdcm";
import { getObjectConfig as d, defineObjectModel as u, ObjectRule as f } from "@vis-three/module-object";
import { Box3 as s, Object3D as m } from "three";
import { clone as p } from "three/examples/jsm/utils/SkeletonUtils.js";
const y = function() {
  return Object.assign(d(), {
    url: "",
    raw: !1
  });
};
function b(r, a) {
  this.boundingBox.copy(this.cacheBox).applyMatrix4(this.matrixWorld), r.ray.intersectsBox(this.boundingBox) && a.push({
    distance: r.ray.origin.distanceTo(this.position),
    object: this,
    point: this.position
  });
}
const M = () => {
}, x = (r) => {
  const a = p(r);
  return a.traverse((o) => {
    const e = o;
    if (e.geometry && (e.geometry = e.geometry.clone()), e.material) {
      const c = (t) => {
        for (const n of Object.keys(t))
          typeof t[n] == "object" && t[n] !== null && t[n].isTexture && (t[n] = t[n].clone());
      };
      if (Array.isArray(e.material)) {
        e.material = e.material.map((t) => t.clone());
        for (const t of e.material)
          c(t);
      } else
        e.material = e.material.clone(), c(e.material);
    }
  }), a;
};
function g(r, a) {
  const o = x(r);
  return o.type = "Model", o.cacheBox = new s(), o.boundingBox = new s(), o.cacheBox.setFromObject(o, !0), o.traverse((e) => {
    e.raycast = M;
  }), o.raycast = b, o;
}
const h = u((r) => ({
  type: "LoadModel",
  config: y,
  commands: {
    set: {
      //TODO:
      url() {
      },
      //TODO:
      raw() {
      }
    }
  },
  create({ model: a, config: o, engine: e }) {
    e.resourceManager.resourceMap.has(o.url) || console.error(
      `LoadModelModel: can not found url in resourceManager: ${o.url}`
    );
    const c = e.resourceManager.resourceMap.get(o.url) || new m(), t = g(c, o.raw);
    return r.create({
      model: a,
      target: t,
      config: o,
      filter: {},
      engine: e
    }), t;
  },
  dispose({ target: a }) {
    r.dispose({ target: a });
  }
})), L = i({
  type: "model",
  object: !0,
  rule: f,
  models: [h],
  lifeOrder: l.THREE
});
export {
  L as default
};
