export interface Appliance {
    _id: string;
    name: string;
    brand: string;
    desc: string;
    date: Date;
    applianceID: string;
    details: APDetails[];
}
export interface APDetails{
    weight: number;
    height: number;
    width: number;
    cost: number;
    condition: string;
}