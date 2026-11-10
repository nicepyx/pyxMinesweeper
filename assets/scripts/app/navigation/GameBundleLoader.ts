import { assetManager, AssetManager, Prefab } from "cc";
import { GameId } from "./GameId";

/** 单个玩法加载过程的进度回调，progress 的有效范围为 0～1。 */
export type GameLoadProgressHandler = (progress: number) => void;

/** 进入玩法前需要交给 GameNavigator 的资源。 */
export interface GameResourceResult {
    readonly bundle: AssetManager.Bundle;
    readonly entryPrefab: Prefab;
}

interface GameBundleDefinition {
    /** Cocos Asset Bundle 的名称。 */
    readonly bundleName: string;

    /** 入口预制体在对应 Bundle 中的相对路径，不包含扩展名。 */
    readonly entryPrefabPath: string;
}

/** 每个 GameId 与其 Asset Bundle、入口预制体之间的明确映射。 */
const gameBundleDefinitions: Readonly<Record<GameId, GameBundleDefinition>> = {
    [GameId.Minesweeper]: {
        bundleName: "minesweeper",
        entryPrefabPath: "prefabs/MineGameScreen",
    },
    [GameId.SuperRacers]: {
        bundleName: "superRacers",
        entryPrefabPath: "prefabs/RacersScreen",
    },
};

/** 按 GameId 加载玩法 Bundle，并合并同一玩法的重复加载请求。 */
export class GameBundleLoader {
    /** Bundle 清单加载在玩法总进度中占 10%。 */
    private static readonly bundleLoadWeight = 0.1;

    /**
     * Map 中缓存 Promise，而不是只缓存最终 Prefab。
     * 这样同一玩法的并发请求也会等待同一个加载过程。
     */
    private readonly loadRequests = new Map<GameId, Promise<GameResourceResult>>();

    /**
     * 加载指定玩法需要的资源。
     * 已存在的请求会被复用；失败请求会从 Map 删除，以便玩家再次尝试。
     */
    public async load(
        gameId: GameId,
        progressHandler: GameLoadProgressHandler,
    ): Promise<GameResourceResult> {
        const existingRequest = this.loadRequests.get(gameId);
        if (existingRequest) {
            const result = await existingRequest;
            progressHandler(1);
            return result;
        }

        const request = this.loadGame(gameId, progressHandler);
        this.loadRequests.set(gameId, request);

        try {
            return await request;
        } catch (error) {
            // 失败的 Promise 不能永久缓存，否则该玩法将无法再次尝试加载。
            if (this.loadRequests.get(gameId) === request) {
                this.loadRequests.delete(gameId);
            }

            throw error;
        }
    }

    /** 按玩法配置依次加载 Bundle 清单和入口预制体。 */
    private async loadGame(
        gameId: GameId,
        progressHandler: GameLoadProgressHandler,
    ): Promise<GameResourceResult> {
        const definition = gameBundleDefinitions[gameId];
        progressHandler(0);

        const bundle = await this.loadBundle(definition.bundleName);
        progressHandler(GameBundleLoader.bundleLoadWeight);

        const entryPrefab = await this.loadEntryPrefab(
            bundle,
            definition.entryPrefabPath,
            progressHandler,
        );

        progressHandler(1);
        return { bundle, entryPrefab };
    }

    /** 已加载的 Bundle 直接复用，否则等待 Cocos 完成 Bundle 清单加载。 */
    private loadBundle(bundleName: string): Promise<AssetManager.Bundle> {
        const loadedBundle = assetManager.getBundle(bundleName);
        if (loadedBundle) {
            return Promise.resolve(loadedBundle);
        }

        return new Promise((resolve, reject) => {
            assetManager.loadBundle(bundleName, (error, bundle) => {
                if (error) {
                    reject(error);
                    return;
                }

                if (!bundle) {
                    reject(new Error(`[GameBundleLoader] Bundle "${bundleName}" is empty.`));
                    return;
                }

                resolve(bundle);
            });
        });
    }

    /** 加载玩法入口预制体，并将资源进度映射到剩余的 90%。 */
    private loadEntryPrefab(
        bundle: AssetManager.Bundle,
        prefabPath: string,
        progressHandler: GameLoadProgressHandler,
    ): Promise<Prefab> {
        return new Promise((resolve, reject) => {
            bundle.load(
                prefabPath,
                Prefab,
                (finished, total) => {
                    const prefabProgress = total > 0 ? finished / total : 0;
                    const totalProgress =
                        GameBundleLoader.bundleLoadWeight +
                        prefabProgress * (1 - GameBundleLoader.bundleLoadWeight);

                    progressHandler(totalProgress);
                },
                (error, prefab) => {
                    if (error) {
                        reject(error);
                        return;
                    }

                    if (!prefab) {
                        reject(new Error(`[GameBundleLoader] Prefab "${prefabPath}" is empty.`));
                        return;
                    }

                    resolve(prefab);
                },
            );
        });
    }
}
