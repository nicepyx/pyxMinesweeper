import { _decorator } from "cc";
const { ccclass } = _decorator;

/** 与 Cocos 节点无关的通用数值工具。 */
@ccclass("Utils")
export class Utils {
    /** 将数值限制在闭区间 [min, max] 内。 */
    public static clamp(value: number, min: number, max: number): number {
        return Math.max(min, Math.min(max, value));
    }

    /** 将进度等比例限制在 0～1 范围内。 */
    public static clamp01(value: number): number {
        return this.clamp(value, 0, 1);
    }
}
