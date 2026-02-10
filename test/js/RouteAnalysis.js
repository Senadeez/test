import { TollCalculator } from './TollCalculator.js';
import { TollPricing } from './TollPricing.js';
import { VehicleType } from './VehicleType.js';

export class RouteAnalysis{
    constructor(path, totalCost, vehicleType = null){
        this.path = path;
        this.totalCost = totalCost;
        this.segments = [];
        this.totalDistance = TollCalculator.calculateSegmentDistanceForPath(path);

        if(vehicleType !== null){
            this.vehicleType = vehicleType;
            this.fuelCost = TollPricing.calculateFuelCost(this.totalDistance, vehicleType);
        } else{
            this.vehicleType = VehicleType.CAR;
            this.fuelCost = TollCalculator.calculateFuelCost(this.totalDistance);
        }
    }
}

export default RouteAnalysis;