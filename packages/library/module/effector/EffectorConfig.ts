import { Vector3Config } from "@vis-three/tdcm";
import { ObjectConfig, getObjectConfig } from "@vis-three/module-object";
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

export const getReflectorConfig = function (): ReflectorConfig {
  return Object.assign(getObjectConfig(), {
    geometry: "",
    color: "rgb(127, 127, 127)",
    textureWidth: 0,
    textureHeight: 0,

    clipBias: 0,
    multisample: 4,
  });
};

export const getAdvReflectorConfig = function (): AdvReflectorConfig {
  return Object.assign(getObjectConfig(), {
    geometry: "",
    color: "rgb(127, 127, 127)",
    textureWidth: 0,
    textureHeight: 0,
    opacity: 1,
    transparent: false,

    clipBias: 0,
    multisample: 4,
  });
};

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

export const getFloatParticleConfig = function (): FloatParticleConfig {
  return Object.assign(getObjectConfig(), {
    range: {
      top: 100,
      bottom: -100,
      left: -100,
      right: 100,
      front: 100,
      back: -100,
    },
    amount: 200,
    size: 1,
    alphaMap: "",
    opacity: 1,
    flicker: true,
    time: 0,
    floatRange: 5,
    refColor: "rgb(255, 255, 255)",
    colorRange: 0.5,
  });
};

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

export const getDeepWaterConfig = function (): DeepWaterConfig {
  return Object.assign(getObjectConfig(), {
    geometry: "",
    textureWidth: 512,
    textureHeight: 512,
    waterNormals: "",
    waterColor: "rgb(127, 127, 127)",
    sunColor: "rgb(255, 255, 255)",
    sunDirection: { x: 0.70707, y: 0.70707, z: 0.0 },
    size: 1,
    alpha: 1,
    time: 0,
    distortionScale: 20,
    eye: {
      x: 0,
      y: 0,
      z: 0,
    },
    fog: false,
  });
};
