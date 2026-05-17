import { StationaryDecorator } from "./StationaryDecorator";

export class Pencils extends StationaryDecorator {
    private readonly unitPrice: number = 10;

    calculateCost(): number {
        return this.stationary.calculateCost() + (this.unitPrice * this.quantity);
    }

    getDescription(): string {
        const baseDesc = this.stationary.getDescription();
        return (baseDesc === "Empty Cart" ? "" : baseDesc + ", ") + `Pencils (Qty: ${this.quantity})`;
    }
}
