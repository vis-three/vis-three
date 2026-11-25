import { SUPPORT_LIFE_CYCLE } from "@vis-three/tdcm";
import { defineModule } from "@vis-three/tdcm";
import { ObjectRule } from "@vis-three/module-object";
import Object3DModel from "./models/Object3DModel";
import LoadObject3DModel from "./models/LoadObject3DModel";

export * from "./Object3DConfig";

export default defineModule({
  type: "object3D",
  object: true,
  rule: ObjectRule,
  models: [Object3DModel, LoadObject3DModel],
  lifeOrder: SUPPORT_LIFE_CYCLE.THREE,
});
