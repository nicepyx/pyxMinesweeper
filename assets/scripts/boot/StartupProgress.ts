import { Utils } from "../Utils";

/** 启动总进度变化时的回调，progress 的有效范围为 0～1。 */
export type StartupProgressHandler = (progress: number) => void;

/**
 * 汇总启动阶段的资源加载和应用初始化两条异步分支的进度。
 * 本类只负责进度计算，不负责执行具体的加载或初始化任务。
 */
export class StartupProgress {
    /** app_init Bundle 及其必要资源的加载进度。 */
    private assetProgress = 0;

    /** AppInitializer 中各项启动任务的完成进度。 */
    private initializerProgress = 0;

    /**
     * @param progressHandler 综合进度变化后的通知回调。
     * @param assetWeight 资源加载在总进度中的权重，默认占 70%。
     */
    public constructor(
        private readonly progressHandler: StartupProgressHandler,
        private readonly assetWeight = 0.7,
    ) {}

    /** 将两条分支的进度归零，并立即同步给进度条。 */
    public reset(): void {
        this.assetProgress = 0;
        this.initializerProgress = 0;
        this.notifyProgressChanged();
    }

    /** 更新资源加载进度，并重新计算启动总进度。 */
    public setAssetProgress(progress: number): void {
        this.assetProgress = Utils.clamp01(progress);
        this.notifyProgressChanged();
    }

    /** 更新应用初始化进度，并重新计算启动总进度。 */
    public setInitializerProgress(progress: number): void {
        this.initializerProgress = Utils.clamp01(progress);
        this.notifyProgressChanged();
    }

    /** 按权重合并两条分支的进度，然后通知 LoadingScene。 */
    private notifyProgressChanged(): void {
        // 资源权重限制在 0～1，初始化任务使用剩余权重。
        const normalizedAssetWeight = Utils.clamp01(this.assetWeight);
        const initializerWeight = 1 - normalizedAssetWeight;

        const totalProgress =
            this.assetProgress * normalizedAssetWeight + this.initializerProgress * initializerWeight;

        this.progressHandler(totalProgress);
    }
}
