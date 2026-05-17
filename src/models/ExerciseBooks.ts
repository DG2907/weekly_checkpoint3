import { StationaryDecorator } from "./StationaryDecorator";

export class ExerciseBooks extends StationaryDecorator {
    private readonly unitPrice: number = 30;

    calculateCost(): number {
        return this.stationary.calculateCost() + (this.unitPrice * this.quantity);
    }

    getDescription(): string {
        const baseDesc = this.stationary.getDescription();
        return (baseDesc === "Empty Cart" ? "" : baseDesc + ", ") + `Exercise Books (Qty: ${this.quantity})`;
    }
}
