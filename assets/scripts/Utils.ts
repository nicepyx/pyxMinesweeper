import { _decorator, Component, Node } from "cc";
const { ccclass, property } = _decorator;

@ccclass("Utils")
export class Utils {
    public static clamp(value: number, min: number, max: number): number {
        return Math.max(min, Math.min(max, value));
    }

    public static clamp01(value: number): number {
        return this.clamp(value, 0, 1);
    }
}
