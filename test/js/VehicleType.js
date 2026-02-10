export class VehicleType {
    constructor(name, fuelEfficiency, fuelPrice) {
        this.name = name;
        this.fuelEfficiency = fuelEfficiency;
        this.fuelPrice = fuelPrice;
        this.tollMultiplier = 0; // not used
    }

    getName() {
        return this.name;
    }
    getFuelEfficiency() {
        return this.fuelEfficiency;
    }
    getFuelPrice() {
        return this.fuelPrice;
    }
    getTollMultiplier() {
        return this.tollMultiplier;
    }

    static CAR = new VehicleType("Blind Van", 12.0, 10000.0);
    static FUSO = new VehicleType("FUSO", 4.0, 6800.0);
    static BOX_TRUCK = new VehicleType("Box Truck", 3.5, 6800.0);

    static getAllVehicles() {
        return [VehicleType.CAR, VehicleType.FUSO, VehicleType.BOX_TRUCK];
    }

    static getVehicleByName(name) {
        const vehicles = VehicleType.getAllVehicles();
        for (const vehicle of vehicles) {
            if(vehicle.getName().toLowerCase() === name.toLowerCase()) {
                return vehicle;
            }
        }
        return VehicleType.CAR; //defaul to car
    }
}

export default VehicleType;