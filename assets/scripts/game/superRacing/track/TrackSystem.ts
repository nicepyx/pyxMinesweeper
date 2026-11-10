import { _decorator, Component, Node, TiledLayer, TiledMap, UITransform, Vec3 } from "cc";
const { ccclass, property } = _decorator;

@ccclass("TrackSystem")
export class TrackSystem extends Component {
    @property({ type: Node })
    public mapNode: Node = null;
    @property({ type: Node })
    public playerCar: Node = null;

    private tiledMap: TiledMap = null;
    private roadLayer: TiledLayer = null;
    private mapTransform: UITransform = null;

    private lastOnRoad: boolean = null;

    protected start() {
        if (!this.mapNode || !this.playerCar) {
            console.error("TrackSystem 节点没有绑定");
            this.enabled = false;
            return;
        }

        this.tiledMap = this.mapNode.getComponent(TiledMap);
        this.mapTransform = this.mapNode.getComponent(UITransform);

        this.roadLayer = this.tiledMap?.getLayer("road") ?? null;

        if (!this.tiledMap || !this.mapTransform || !this.roadLayer) {
            this.enabled = false;
        }
    }

    protected update() {
        if (!this.playerCar) return;
        const onRoad = this.isOnRoad(this.playerCar.worldPosition);

        if (onRoad !== this.lastOnRoad) {
            this.lastOnRoad = onRoad;
            console.log(onRoad ? "处于赛道" : "处于草地");
        }
    }

    public isOnRoad(worldPos: Vec3): boolean {
        if (!this.tiledMap || !this.roadLayer || !this.mapTransform) return false;

        const localPos = this.mapTransform.convertToNodeSpaceAR(worldPos);

        const tileSize = this.tiledMap.getTileSize();
        const mapSize = this.tiledMap.getMapSize();

        const mapWidth = mapSize.width * tileSize.width;
        const mapHeight = mapSize.height * tileSize.height;

        const x = localPos.x + mapWidth * this.mapTransform.anchorX;
        const y = localPos.y + mapHeight * this.mapTransform.anchorY;

        const tileX = Math.floor(x / tileSize.width);
        const tileY = Math.floor((mapHeight - y) / tileSize.height);

        if (tileX < 0 || tileY < 0 || tileX >= mapSize.width || tileY >= mapSize.height) {
            return false;
        }

        const gid = this.roadLayer.getTileGIDAt(tileX, tileY);

        return gid !== null && gid !== 0;
    }
}
