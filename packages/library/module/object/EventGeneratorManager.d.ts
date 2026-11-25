import { ObjectEvent } from "@vis-three/plugin-event-manager";
import { EngineSupport } from "@vis-three/tdcm";
import { DeepPartial } from "@vis-three/utils";
export interface BasicEventConfig {
    name: string | Symbol;
}
export type EventGenerator<C extends BasicEventConfig = BasicEventConfig, E extends EngineSupport = EngineSupport> = (engine: E, config: C) => (event?: ObjectEvent) => void;
export declare class EventGeneratorManager {
    private static engine;
    private static configLibrary;
    private static generatorLibrary;
    /**
     * 注册配置
     * @param config 配置模板
     * @param generator 生成器
     * @returns this
     */
    static register: <C extends BasicEventConfig>({ config, generator, }: {
        config: C;
        generator: EventGenerator<C>;
    }) => EventGeneratorManager;
    /**
     * 生成配置
     * @param name 配置名
     * @param merge 配置的预设
     * @returns BasicEventConfig
     */
    static generateConfig<C extends BasicEventConfig = BasicEventConfig>(name: string, merge: DeepPartial<C>): C | null;
    static generateEvent(config: BasicEventConfig, engine: EngineSupport): (event?: ObjectEvent) => void;
    /**
     * 判断管理器中是否注册该事件
     * @param name 事件名
     * @returns boolean
     */
    static has(name: string): boolean;
    static useEngine(engine: EngineSupport): void;
    static createEvent<C extends BasicEventConfig = BasicEventConfig>(name: string, merge: DeepPartial<C>, engine?: EngineSupport): ((event?: ObjectEvent | undefined) => void) | null;
}
