import { StationaryDecorator } from "./StationaryDecorator";

export class Pens extends StationaryDecorator {
    private readonly unitPrice: number = 12;

    calculateCost(): number {
        return this.stationary.calculateCost() + (this.unitPrice * this.quantity);
    }

    getDescription(): string {
        const baseDesc = this.stationary.getDescription();
        return (baseDesc === "Empty Cart" ? "" : baseDesc + ", ") + `Pens (Qty: ${this.quantity})`;
    }
}
