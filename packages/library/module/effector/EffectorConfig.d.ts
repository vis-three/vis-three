import { Vector3Config } from "@vis-three/tdcm";
import { ObjectConfig } from "@vis-three/module-object";
export interface ReflectorConfig extends ObjectConfig {
    geometry: string;
    color: string;
    textureWidth: number;
    textureHeight: number;
    clipBias: number;
    multisample: number;
}
export interface AdvReflectorConfig extends ObjectConfig {
    geometry: string;
    color: string;
    textureWidth: number;
    textureHeight: number;
    opacity: number;
    transparent: boolean;
    clipBias: number;
    multisample: number;
}
export declare const getReflectorConfig: () => ReflectorConfig;
export declare const getAdvReflectorConfig: () => AdvReflectorConfig;
export interface FloatParticleConfig extends ObjectConfig {
    range: {
        top: number;
        bottom: number;
        left: number;
        right: number;
        front: number;
        back: number;
    };
    amount: number;
    size: number;
    alphaMap: string;
    opacity: number;
    flicker: boolean;
    time: number;
    floatRange: number;
    refColor: string;
    colorRange: number;
}
export declare const getFloatParticleConfig: () => FloatParticleConfig;
export interface DeepWaterConfig extends ObjectConfig {
    geometry: string;
    textureWidth: number;
    textureHeight: number;
    waterNormals: string;
    waterColor: string;
    sunColor: string;
    sunDirection: Vector3Config;
    size: number;
    alpha: number;
    time: number;
    distortionScale: number;
    eye: Vector3Config;
    fog: boolean;
}
export declare const getDeepWaterConfig: () => DeepWaterConfig;
