import { _decorator, Component, Node } from "cc";
import { CarModel } from "./CarModel";
const { ccclass, property } = _decorator;

@ccclass("CarView")
export class CarView extends Component {
    public render(model: CarModel): void {
        this.node.setPosition(model.x, model.y, this.node.position.z);
        const angle = (model.heading * 180) / Math.PI;
        this.node.setRotationFromEuler(0, 0, -angle);
    }
}
