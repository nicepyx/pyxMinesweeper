import { _decorator, Camera, Component, Node, UITransform, Vec3, view } from "cc";
const { ccclass, property } = _decorator;

@ccclass("CameraFollow")
export class CameraFollow extends Component {
    @property({ type: Node })
    public target: Node = null;

    @property({ type: Node })
    public mapNode: Node = null;

    @property
    public followSpeed: number = 5;
    @property
    public limitToMap = true;

    private camera: Camera = null;

    private readonly targetPos = new Vec3();
    private readonly cameraPos = new Vec3();

    protected start(): void {
        this.camera = this.getComponent(Camera);
        if (!this.camera || !this.target) {
            this.enabled = false;
            return;
        }
        this.follow(0, true);
    }

    protected lateUpdate(dt: number): void {
        this.follow(dt, false);
    }

    private follow(dt: number, instant: boolean): void {
        if (!this.target || !this.camera) return;

        this.target.getWorldPosition(this.targetPos);
        this.node.getWorldPosition(this.cameraPos);

        let targetX = this.targetPos.x;
        let targetY = this.targetPos.y;

        if (this.limitToMap && this.mapNode) {
            const ui = this.mapNode.getComponent(UITransform);

            if (ui) {
                const bounds = ui.getBoundingBoxToWorld();

                const halfH = this.camera.orthoHeight;
                const visibleSize = view.getVisibleSize();
                const aspect = visibleSize.width / Math.max(1, visibleSize.height);
                const halfW = halfH * aspect;

                const minX = bounds.x + halfW;
                const maxX = bounds.x + bounds.width - halfW;
                const minY = bounds.y + halfH;
                const maxY = bounds.y + bounds.height - halfH;

                targetX = minX <= maxX ? Math.max(minX, Math.min(maxX, targetX)) : bounds.x + bounds.width / 2;
                targetY = minY <= maxY ? Math.max(minY, Math.min(maxY, targetY)) : bounds.y + bounds.height / 2;
            }
        }

        const t = instant ? 1 : 1 - Math.exp(-this.followSpeed * dt);
        const x = this.cameraPos.x + (targetX - this.cameraPos.x) * t;
        const y = this.cameraPos.y + (targetY - this.cameraPos.y) * t;
        this.node.setWorldPosition(x, y, this.cameraPos.z);
    }
}
