export class SegmentDetail {
    constructor(from, to, cost, distance, sectionType, sectionName) {
        this.from = from;
        this.to = to;
        this.cost = cost;
        this.distance = distance;
        this.sectionType = sectionType;
        this.sectionName = sectionName;
    }
}

export default SegmentDetail;