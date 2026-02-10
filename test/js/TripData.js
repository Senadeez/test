export class TripData {
    constructor(vehicleType, segments) {
        this.vehicleType = vehicleType;
        this.segments = segments;
    }

    getVehicleType() {
        return this.vehicleType;
    }

    getSegments() {
        return this.segments;
    }
}

export default TripData;