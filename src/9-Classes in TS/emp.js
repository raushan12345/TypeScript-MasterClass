class Employee{
    //Properties
    id;
    name;
    salary

    constructor(id, name, salary){
        this.id = id
        this.name = name
        this.salary = salary
        Object.preventExtensions(this)
    }

    printDetails(){
        console.log("=======EMP Enfo=========")
        console.log("Emp id", this.id)
        console.log("Emp name", this.name)
        console.log("Emp salary", this.salary)

    }
}

export{Employee}