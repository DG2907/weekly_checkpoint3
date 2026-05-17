import type { IStationary } from "./IStationary";

export class BaseStationary implements IStationary {
    calculateCost(): number {
        return 0;
    }
    getDescription(): string {
        return "Empty Cart";
    }
}
