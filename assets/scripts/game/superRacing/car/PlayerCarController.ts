import { _decorator, Component, EventKeyboard, input, Input, KeyCode, Node } from "cc";
import { CarInput, CarModel } from "./CarModel";
import { CarView } from "./CarView";
import { TrackSystem } from "../track/TrackSystem";
const { ccclass, property } = _decorator;

@ccclass("PlayerCarController")
export class PlayerCarController extends Component {
    @property
    startHeadingDegrees = 90;

    private model = new CarModel();
    private view: CarView = null;
    private keys = new Set<KeyCode>();
    private trackSystem: TrackSystem = null;

    protected onLoad(): void {
        const pos = this.node.position;
        this.model.x = pos.x;
        this.model.y = pos.y;
        this.model.heading = (this.startHeadingDegrees * Math.PI) / 180;

        this.view = this.getComponent(CarView);
    }
    start() {
        this.trackSystem = this.findTrackSystem();
    }
    private findTrackSystem(): TrackSystem {
        let parent: Node = this.node.parent;
        while (parent) {
            const track = parent.getComponent(TrackSystem);

            if (track) {
                return track;
            }
            parent = parent.parent;
        }
        return null;
    }

    protected onEnable(): void {
        input.on(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.on(Input.EventType.KEY_UP, this.onKeyUp, this);
    }

    protected onDisable(): void {
        input.off(Input.EventType.KEY_DOWN, this.onKeyDown, this);
        input.off(Input.EventType.KEY_UP, this.onKeyUp, this);
        this.keys.clear();
    }

    private onKeyDown(event: EventKeyboard): void {
        this.keys.add(event.keyCode);
    }

    private onKeyUp(event: EventKeyboard): void {
        this.keys.delete(event.keyCode);
    }

    protected update(dt: number): void {
        const command: CarInput = {
            throttle: Number(this.keys.has(KeyCode.KEY_W)) - Number(this.keys.has(KeyCode.KEY_S)),
            steering: Number(this.keys.has(KeyCode.KEY_D)) - Number(this.keys.has(KeyCode.KEY_A)),
        };
        const isOnRoad = this.trackSystem ? this.trackSystem.isOnRoad(this.node.worldPosition) : true;
        this.model.update(dt, command, isOnRoad);
        this.view?.render(this.model);
    }
}
