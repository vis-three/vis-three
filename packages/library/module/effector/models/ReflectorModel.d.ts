import { EngineSupport } from "@vis-three/tdcm";
import { ReflectorConfig } from "../EffectorConfig";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
declare const _default: import("@vis-three/tdcm").ModelOption<ReflectorConfig, Reflector, import("@vis-three/module-object").ObjectModelContext, import("@vis-three/module-object").ObjectModelShared & {
    setSize: (reflector: Reflector, config: ReflectorConfig, engine: EngineSupport) => void;
}, EngineSupport, import("@vis-three/tdcm").Compiler<EngineSupport>, Record<string, import("@vis-three/tdcm").LoadUnit>>;
export default _default;
