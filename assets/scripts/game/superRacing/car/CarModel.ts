export interface CarInput {
    throttle: number;
    steering: number;
}

export class CarModel {
    public x = 0;
    public y = 0;
    public heading = 0;
    public speed = 0;

    // 基础赛车参数
    public acceleration = 450;
    public friction = 200;
    public maxSpeed = 500;
    public maxReverseSpeed = 150;
    public turnSpeed = Math.PI * 0.8;

    // 草地参数
    public grassAccelerationFactor = 0.6;
    public grassSpeedFactor = 0.45;
    public grassFrictionFactor = 2;
    public grassOverspeedDeceleration = 600;

    public update(dt: number, input: CarInput, isOnRoad: boolean = true): void {
        this.updateSpeed(dt, input.throttle, isOnRoad);
        this.updateRotation(dt, input.steering);
        this.updatePosition(dt);
    }

    private updateSpeed(dt: number, throttle: number, isOnRoad: boolean): void {
        const acceleration = this.acceleration * (isOnRoad ? 1 : this.grassAccelerationFactor);

        const friction = this.friction * (isOnRoad ? 1 : this.grassFrictionFactor);

        const maxForward = this.maxSpeed * (isOnRoad ? 1 : this.grassSpeedFactor);

        const maxReverse = this.maxReverseSpeed * (isOnRoad ? 1 : this.grassSpeedFactor);

        // 1. 油门与自然减速
        if (throttle !== 0) {
            this.speed += throttle * acceleration * dt;
        } else {
            const resistance = friction * dt;

            if (Math.abs(this.speed) <= resistance) {
                this.speed = 0;
            } else {
                this.speed -= Math.sign(this.speed) * resistance;
            }
        }

        // 2. 限制最大速度
        if (isOnRoad) {
            this.speed = Math.max(-maxReverse, Math.min(maxForward, this.speed));
        } else {
            // 草地超速时逐渐减速
            const deceleration = this.grassOverspeedDeceleration * dt;

            if (this.speed > maxForward) {
                this.speed = Math.max(maxForward, this.speed - deceleration);
            } else if (this.speed < -maxReverse) {
                this.speed = Math.min(-maxReverse, this.speed + deceleration);
            }
        }
    }

    private updateRotation(dt: number, steering: number): void {
        if (Math.abs(this.speed) < 1) return;

        const speedFactor = Math.min(Math.abs(this.speed) / 180, 1);

        this.heading += steering * this.turnSpeed * speedFactor * Math.sign(this.speed) * dt;
    }

    private updatePosition(dt: number): void {
        this.x += Math.sin(this.heading) * this.speed * dt;
        this.y += Math.cos(this.heading) * this.speed * dt;
    }
}
