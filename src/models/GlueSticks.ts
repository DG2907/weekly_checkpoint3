import { StationaryDecorator } from "./StationaryDecorator";

export class GlueSticks extends StationaryDecorator {
    private readonly unitPrice: number = 25;

    calculateCost(): number {
        return this.stationary.calculateCost() + (this.unitPrice * this.quantity);
    }

    getDescription(): string {
        const baseDesc = this.stationary.getDescription();
        return (baseDesc === "Empty Cart" ? "" : baseDesc + ", ") + `Glue Sticks (Qty: ${this.quantity})`;
    }
}
