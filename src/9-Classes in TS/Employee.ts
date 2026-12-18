export class Employee{
    //instance property
    private _id:number;
    private _name:string;
    private _salary:number;

    constructor(id:number, name:string, salary:number){
        this._id = id
        this._name = name
        this._salary = salary
    }

    setId(id:number){
        this._id = id
    }

    
    public set id(id : number) {
        this._id = id;
    }

    public get id():number {
        return this._id
    }



    getId(){
        return this._id
    }

    printDetails(): void{
        console.log("EMP INFO")
        console.log("EMP NAME", this._name)
        console.log("EMP ID", this._id)
        console.log("EMP SALARY", this._salary)

    }

    calculateAnnualSalary(): number {
        return this._salary*12
    }
}