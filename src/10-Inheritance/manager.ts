class Manager{
    private _id:number
    private _name:string
    private _salary:number
    private _teamSize:number

    constructor(id:number,name:string,salary:number,teamSize:number){
        this._id=id
        this._name=name
        this._salary=salary
        this._teamSize=teamSize
    }

    public get id(): number {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get salary(): number {
        return this._salary;
    }

    public set salary(salary: number) {
        this._salary = salary;
    }

    public get name(): string {
        return this._name;
    }

    public set name(name: string) {
        this._name = name;
    }
}