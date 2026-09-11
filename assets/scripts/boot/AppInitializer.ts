/**
 * 一个应用初始化任务必须遵守的接口。
 *
 * 以后读取配置、初始化存档和初始化音频服务，
 * 都分别实现这个接口。
 */
export interface AppInitializationTask {
    /** 用于日志和加载界面提示的任务名称。 */
    readonly name: string;

    /** 执行初始化；失败时直接抛出异常。 */
    initialize(): Promise<void>;
}

/**
 * AppInitializer 的进度回调。
 * progress：当前初始化总进度，范围为 0～1。
 * taskName：当前正在执行的任务名称。
 */
export type AppInitializerProgressHandler = (progress: number, taskName: string) => void;

/**
 * 依次执行应用启动所需的初始化任务。
 * 本类只负责任务调度，不负责读取配置或操作存档。
 */
export class AppInitializer {
    private readonly tasks: readonly AppInitializationTask[];

    /**
     * 创建初始化器时传入本次需要执行的全部任务。
     * 复制数组是为了避免外部在初始化过程中修改任务列表。
     */
    public constructor(tasks: readonly AppInitializationTask[]) {
        this.tasks = [...tasks];
    }

    /** 顺序执行全部任务，并持续上报初始化进度。 */
    public async initialize(progressHandler: AppInitializerProgressHandler): Promise<void> {
        const taskCount = this.tasks.length;

        // 没有任务时直接报告初始化完成。
        if (taskCount === 0) {
            progressHandler(1, "");
            return;
        }

        for (let index = 0; index < taskCount; index++) {
            const task = this.tasks[index];

            // 执行前先通知当前任务名称和已有进度。
            progressHandler(index / taskCount, task.name);

            // 当前任务完成后才能继续下一个任务。
            await task.initialize();

            progressHandler((index + 1) / taskCount, task.name);
        }
    }
}
