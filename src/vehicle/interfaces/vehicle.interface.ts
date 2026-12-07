export interface Vehicle{
    id:number,
    registrationNumber:string,
    make:string,
    model:string,
    manufacturingYear:number,
    fuelType:string,
    currentOdometer:number,
    nickname?:string
}