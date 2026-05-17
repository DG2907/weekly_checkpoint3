import { StationaryDecorator } from "./StationaryDecorator";

export class Sharpener extends StationaryDecorator {
    private readonly unitPrice: number = 18;

    calculateCost(): number {
        return this.stationary.calculateCost() + (this.unitPrice * this.quantity);
    }

    getDescription(): string {
        const baseDesc = this.stationary.getDescription();
        return (baseDesc === "Empty Cart" ? "" : baseDesc + ", ") + `Sharpener (Qty: ${this.quantity})`;
    }
}
