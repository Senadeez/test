import { TollCalculator } from './TollCalculator.js';

export class TollPricing {
    static calculateTollCost(origin, destination, vehicle) {
        return TollCalculator.getTollCostBetween(origin, destination);
    }

    static calculateRouteTollCost(path, vehicle) {
        return 0;
    }

    static calculateFuelCost(distance, vehicle) {
        const litersNeeded = distance / vehicle.getFuelEfficiency();
        return litersNeeded * vehicle.getFuelPrice();
    }

    static getTollMultiplier(vehicle) {
        const vehicleName = vehicle.getName();
        if(vehicleName === "Blind Van") {
            return "Golongan 1";
        } else if(vehicleName === "Box Truck") {
            return "Golongan 2";
        } else if(vehicleName === "FUSO") {
            return "Golongan 3";
        }
        return "Standard rate";
    }
}

export default TollPricing;