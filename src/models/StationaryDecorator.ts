import type { IStationary } from "./IStationary";

export abstract class StationaryDecorator implements IStationary {
    protected stationary: IStationary;
    protected quantity: number;

    constructor(stationary: IStationary, quantity: number) {
        this.stationary = stationary;
        this.quantity = quantity;
    }

    abstract calculateCost(): number;
    abstract getDescription(): string;
}
