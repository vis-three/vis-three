import { defineModule, SUPPORT_LIFE_CYCLE } from "@vis-three/tdcm";
import { ObjectRule } from "@vis-three/module-object";
import ReflectorModel from "./models/ReflectorModel";
import FloatParticleModel from "./models/FloatParticleModel";
import DeepWaterModel from "./models/DeepWaterModel";

export default defineModule({
  type: "effector",
  object: true,
  rule: ObjectRule,
  models: [ReflectorModel, FloatParticleModel, DeepWaterModel],
  lifeOrder: SUPPORT_LIFE_CYCLE.THREE,
});
