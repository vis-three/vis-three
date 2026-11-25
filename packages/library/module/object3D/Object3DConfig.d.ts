import { ObjectConfig } from "@vis-three/module-object";
export interface Object3DConfig extends ObjectConfig {
}
export interface LoadObject3DConfig extends ObjectConfig {
    url: string;
    raw: boolean;
}
export declare const getObject3DConfig: () => Object3DConfig;
export declare const getLoadObject3DConfig: () => LoadObject3DConfig;
