import { TollCalculator } from './TollCalculator.js';
import { RouteAnalysis } from './RouteAnalysis.js';

export class TollCostServive {
    constructor() {
        this.tollCalculator = TollCalculator;
    }

    calculateTotalCost(tripData) {
        return this.tollCalculator.calculateTotalToll(
            tripData.getSegments(), tripData.getVehicleType()
        );
    }
}

export default TollCostServive;